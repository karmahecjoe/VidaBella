/* Servicio de reservas: valida solicitudes y coordina las peticiones a la API. */

function ValorApi(objeto, camel, pascal) {
    return objeto?.[camel] ?? objeto?.[pascal];
}

function NormalizarFechaHora(valor) {
    const fecha = new Date(valor);
    if (Number.isNaN(fecha.getTime()))
        return String(valor || '').slice(0, 16);

    const dos = n => String(n).padStart(2, '0');
    return `${fecha.getFullYear()}-${dos(fecha.getMonth() + 1)}-${dos(fecha.getDate())}T${dos(fecha.getHours())}:${dos(fecha.getMinutes())}`;
}

function AdaptarReservaApi(datos, usuario) {
    const fechaHora = String(ValorApi(datos, 'fechaHoraReserva', 'FechaHoraReserva') || '');
    const fecha = new Date(fechaHora);
    const fechaValida = !Number.isNaN(fecha.getTime());
    const dos = n => String(n).padStart(2, '0');
    const fechaTexto = fechaValida
        ? `${fecha.getFullYear()}-${dos(fecha.getMonth() + 1)}-${dos(fecha.getDate())}`
        : fechaHora.slice(0, 10);
    const horaTexto = fechaValida
        ? `${dos(fecha.getHours())}:${dos(fecha.getMinutes())}`
        : fechaHora.slice(11, 16);

    return new Reserva({
        id: String(ValorApi(datos, 'id', 'Id')),
        branch: Number(ValorApi(datos, 'sucursalId', 'SucursalId')) - 1,
        date: fechaTexto,
        time: horaTexto,
        guests: Number(ValorApi(datos, 'cantidadComensales', 'CantidadComensales')),
        meal: ValorApi(datos, 'tipoComida', 'TipoComida') || '',
        allergies: ValorApi(datos, 'alergias', 'Alergias') || '',
        status: ValorApi(datos, 'estadoReserva', 'EstadoReserva') || 'Pendiente',
        email: usuario?.email || '',
        mesaId: Number(ValorApi(datos, 'mesaId', 'MesaId')),
        nombreCliente: ValorApi(datos, 'nombreCliente', 'NombreCliente') || ''
    });
}

class ReservaServicio {
    async Listar(usuario) {
        if (!usuario) return [];

        const respuesta = await apiCliente.Obtener('/api/Reservas');
        if (!Array.isArray(respuesta))
            throw new Error('La API devolvió un formato de reservas no válido.');

        const nombreUsuario = String(usuario.name || '').trim().toLocaleLowerCase();
        return respuesta
            .filter(datos => String(ValorApi(datos, 'nombreCliente', 'NombreCliente') || '').trim().toLocaleLowerCase() === nombreUsuario)
            .map(datos => AdaptarReservaApi(datos, usuario));
    }

    async Crear(datos, usuario, fechaActual) {
        const reserva = new Reserva(datos);
        if (!usuario || !Number.isInteger(Number(usuario.id)) || Number(usuario.id) <= 0)
            throw new Error('Inicia sesión nuevamente para identificar tu cuenta antes de reservar.');
        if (!reserva.Validar(branches, fechaActual))
            throw new Error('Verifica los datos de la reserva.');

        const [mesas, reservas] = await Promise.all([
            apiCliente.Obtener('/api/Mesas'),
            apiCliente.Obtener('/api/Reservas')
        ]);

        if (!Array.isArray(mesas) || !Array.isArray(reservas))
            throw new Error('La API no devolvió la información necesaria para comprobar la disponibilidad.');

        const sucursalId = reserva.branch + 1;
        const fechaHora = `${reserva.date}T${reserva.time}:00`;
        const fechaHoraClave = `${reserva.date}T${reserva.time}`;
        const mesasOcupadas = new Set(reservas
            .filter(item => {
                const estado = String(ValorApi(item, 'estadoReserva', 'EstadoReserva') || '').toLocaleLowerCase();
                const fechaExistente = NormalizarFechaHora(ValorApi(item, 'fechaHoraReserva', 'FechaHoraReserva'));
                return estado !== 'cancelada' && fechaExistente === fechaHoraClave;
            })
            .map(item => Number(ValorApi(item, 'mesaId', 'MesaId'))));

        const mesa = mesas.find(item => {
            const estado = String(ValorApi(item, 'estado', 'Estado') || 'Libre').trim().toLocaleLowerCase();
            return Number(ValorApi(item, 'sucursalId', 'SucursalId')) === sucursalId &&
                Number(ValorApi(item, 'capacidad', 'Capacidad')) >= reserva.guests &&
                estado === 'libre' &&
                !mesasOcupadas.has(Number(ValorApi(item, 'id', 'Id')));
        });

        if (!mesa)
            throw new Error('No hay mesas disponibles para esa sucursal, fecha, hora y cantidad de personas.');

        // Corregido: camelCase para que C# lo reconozca
        const payload = {
            sucursalId: sucursalId,
            usuarioId: Number(usuario.id),
            mesaId: Number(ValorApi(mesa, 'id', 'Id')),
            fechaHoraReserva: fechaHora,
            cantidadComensales: reserva.guests,
            tipoComida: reserva.meal || null,
            alergias: reserva.allergies || null,
            codigoVestimenta: null
        };

        const creada = await apiCliente.Crear('/api/Reservas', payload);
        return AdaptarReservaApi({
            ...creada,
            nombreCliente: ValorApi(creada, 'nombreCliente', 'NombreCliente') || usuario.name,
            tipoComida: reserva.meal,
            alergias: reserva.allergies
        }, usuario);
    }

    async Cancelar(id) {
        if (!id) throw new Error('No se encontró el identificador de la reserva.');
        await apiCliente.Cancelar(`/api/Reservas/${encodeURIComponent(id)}/cancelar`);
        return true;
    }

    // Quitamos el error y simplemente informamos que no está disponible
    async Modificar(id, datos, usuario, fechaActual) {
        throw new Error('La modificación directa no está disponible. Por favor, cancela tu reserva y crea una nueva.');
    }
}

const reservaServicio = new ReservaServicio();
