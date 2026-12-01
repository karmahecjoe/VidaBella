// Autenticación conectada a los endpoints existentes de la API.
// La sesión se conserva en memoria porque el backend actual no entrega tokens.
class CuentaServicio {
    #usuario = null;

    ObtenerSesion() {
        return this.#usuario;
    }

    async IniciarSesion(datos, registrar) {
        const nombre = String(datos.get('name') || '').trim();
        const email = String(datos.get('email') || '').trim().toLowerCase();
        const telefono = String(datos.get('phone') || '').trim();
        const password = String(datos.get('password') || '');

        if (!email || !password)
            throw new Error('Ingresa tu correo electrónico y contraseña.');

        let respuesta;
        if (registrar) {
            if (!nombre)
                throw new Error('El nombre completo es obligatorio.');

            respuesta = await apiCliente.Crear('/api/Usuarios', {
                nombre: nombre,
                email: email,
                password: password,
                telefono: telefono || null,
                rolId: 4, // Rol Cliente por defecto al registrarse
                estado: 'Activo'
            });
        }
        else {
            respuesta = await apiCliente.Crear('/api/Auth/login', {
                email: email,
                password: password
            });
        }

        const nombreRespuesta = respuesta?.nombre ?? respuesta?.Nombre ?? nombre;
        const emailRespuesta = respuesta?.email ?? respuesta?.Email ?? email;
        const usuario = new Usuario(nombreRespuesta, emailRespuesta, telefono);

        // Asignamos las propiedades del usuario que vienen de la API
        usuario.id = Number(respuesta?.id ?? respuesta?.Id);
        usuario.rol = respuesta?.rol ?? respuesta?.Rol ?? 'Cliente';
        usuario.estado = respuesta?.estado ?? respuesta?.Estado ?? 'Activo';

        if (!Number.isInteger(usuario.id) || usuario.id <= 0)
            throw new Error('La API no devolvió un identificador de usuario válido.');

        this.#usuario = usuario;

        // --- LÓGICA DE REDIRECCIÓN POR ROLES ---
        // Guardamos los datos del usuario en el sessionStorage para que las otras pantallas sepan quién es.
        sessionStorage.setItem('usuarioActivo', JSON.stringify({
            id: usuario.id,
            nombre: usuario.name,
            email: usuario.email,
            rol: usuario.rol
        }));

        if (usuario.rol === 'Chef') {
            window.location.href = 'chef.html';
        } else if (usuario.rol === 'Mesero') {
            window.location.href = 'mesero.html'; // Se creará en el siguiente paso
        } else if (usuario.rol === 'Admin') {
            window.location.href = 'admin.html'; // Se creará en el siguiente paso
        }

        return usuario;
    }

    async ActualizarPerfil(usuario, datos) {
        const nombre = String(datos.get('name') || '').trim();
        const telefono = String(datos.get('phone') || '').trim();
        const password = String(datos.get('password') || '');

        if (!password)
            throw new Error('Confirma tu contraseña para guardar los cambios del perfil.');
        if (!Number.isInteger(Number(usuario.id)) || Number(usuario.id) <= 0)
            throw new Error('No se pudo identificar tu cuenta. Inicia sesión nuevamente.');

        await apiCliente.Actualizar(`/api/Usuarios/${usuario.id}`, {
            nombre: nombre,
            email: usuario.email,
            password: password,
            telefono: telefono || null,
            rolId: 4,
            estado: 'Activo'
        });

        const actualizado = new Usuario(nombre, usuario.email, telefono);
        actualizado.id = usuario.id;
        actualizado.rol = usuario.rol;
        actualizado.estado = usuario.estado;
        this.#usuario = actualizado;
        return actualizado;
    }

    CerrarSesion() {
        this.#usuario = null;
        sessionStorage.removeItem('usuarioActivo'); // Limpiamos la sesión al salir
    }
}

const cuentaServicio = new CuentaServicio();
