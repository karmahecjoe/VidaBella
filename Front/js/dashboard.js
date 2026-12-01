// Seguridad y lógica compartida para los paneles de trabajo

// Verifica que el usuario haya iniciado sesión y tenga el rol correcto
function ValidarAcceso(rolRequerido) {
    const usuarioStr = sessionStorage.getItem('usuarioActivo');

    if (!usuarioStr) {
        alert("No has iniciado sesión. Redirigiendo...");
        window.location.href = "index.html";
        return null;
    }

    const usuario = JSON.parse(usuarioStr);

    // Si no es el rol requerido y tampoco es Admin, lo sacamos
    if (usuario.rol !== rolRequerido && usuario.rol !== 'Admin') {
        alert("No tienes permisos para ver esta pantalla.");
        window.location.href = "index.html";
        return null;
    }

    return usuario;
}

// Cerrar sesión
function CerrarSesion() {
    sessionStorage.removeItem('usuarioActivo');
    window.location.href = "index.html";
}

// Formatear fechas para que se vean bonitas
function FormatearHora(fechaStr) {
    const fecha = new Date(fechaStr);
    if (isNaN(fecha.getTime())) return '--:--';
    return fecha.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
