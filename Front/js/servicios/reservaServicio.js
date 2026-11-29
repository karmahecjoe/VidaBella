// Gestión local de solicitudes. El servidor deberá validar disponibilidad y permisos.
class ReservaServicio {
    constructor(almacenamiento, sucursales) {
        this.almacenamiento = almacenamiento;
        this.sucursales = sucursales;
    }
    Listar() {
        return this.almacenamiento.Obtener('reservations', []).map(datos => new Reserva(datos));
    }
    Crear(datos, usuario, fechaActual) {
        const reserva = new Reserva(datos);
        if (!usuario || !reserva.Validar(this.sucursales, fechaActual)) {
            throw new Error('Verifica los datos de la reserva.');
        }
        reserva.id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        reserva.email = usuario.email;
        reserva.status = 'Pendiente';
        this.almacenamiento.Guardar('reservations', [...this.Listar(), reserva]);
        return reserva;
    }
    Modificar(id, datos, usuario, fechaActual) {
        const lista = this.Listar();
        const reserva = lista.find(item => item.id === id && item.email === usuario?.email && item.status !== 'Cancelada');
        if (!reserva)
            throw new Error('Reserva no disponible.');
        const actualizada = new Reserva({
            ...reserva, ...datos, branch: reserva.branch, status: 'Pendiente'
        });
        if (!actualizada.Validar(this.sucursales, fechaActual))
            throw new Error('Datos de reserva inválidos.');
        this.almacenamiento.Guardar('reservations', lista.map(item => item.id === id ? actualizada : item));
        return actualizada;
    }
    Cancelar(id, usuario) {
        const lista = this.Listar();
        const reserva = lista.find(item => item.id === id && item.email === usuario?.email && item.status !== 'Cancelada');
        if (!reserva)
            throw new Error('Reserva no disponible.');
        reserva.Cancelar();
        this.almacenamiento.Guardar('reservations', lista);
    }
}
const reservaServicio = new ReservaServicio(store, branches);
