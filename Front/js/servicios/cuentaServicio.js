// Servicio de demostración: la autenticación real corresponde al backend.
class CuentaServicio {
    constructor(almacenamiento) {
        this.almacenamiento = almacenamiento;
    }
    ObtenerSesion() {
        const perfil = this.almacenamiento.Obtener('user', null);
        return perfil ? new Usuario(perfil.name, perfil.email, perfil.phone) : null;
    }
    IniciarSesion(datos, registrar) {
        const email = String(datos.get('email') || '').trim().toLowerCase();
        const perfiles = this.almacenamiento.Obtener('profiles', {});
        let usuario;
        if (registrar) {
            if (Object.hasOwn(perfiles, email))
                throw new Error('Ya existe una cuenta de demostración con ese correo.');
            usuario = new Usuario(String(datos.get('name') || ''), email, String(datos.get('phone') || ''));
            perfiles[email] = usuario;
            this.almacenamiento.Guardar('profiles', perfiles);
        }
        else {
            const perfil = Object.hasOwn(perfiles, email) ? perfiles[email] : null;
            if (!perfil)
                throw new Error('Primero crea una cuenta de demostración.');
            usuario = new Usuario(perfil.name, perfil.email, perfil.phone);
        }
        this.almacenamiento.Guardar('user', usuario);
        return usuario;
    }
    ActualizarPerfil(usuario, datos) {
        const actualizado = new Usuario(String(datos.get('name') || ''), usuario.email, String(datos.get('phone') || ''));
        const perfiles = this.almacenamiento.Obtener('profiles', {});
        perfiles[actualizado.email] = actualizado;
        this.almacenamiento.Guardar('profiles', perfiles);
        this.almacenamiento.Guardar('user', actualizado);
        return actualizado;
    }
    CerrarSesion() {
        this.almacenamiento.Guardar('user', null);
    }
}
const cuentaServicio = new CuentaServicio(store);
