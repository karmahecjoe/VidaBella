// Cliente HTTP compartido por los servicios del frontend.
// La URL corresponde al perfil HTTPS definido en launchSettings.json.
const API_BASE_URL = window.BUENAVIDA_API_URL || 'https://localhost:7152';

class ApiError extends Error {
    constructor(status, message, details = null) {
        super(message);
        this.name = 'ApiError';
        this.status = status;
        this.details = details;
    }
}

function MensajeErrorApi(datos, status) {
    if (typeof datos === 'string' && datos.trim())
        return datos;

    if (datos && typeof datos === 'object') {
        const mensaje = datos.mensaje || datos.message || datos.title;
        if (mensaje)
            return mensaje;

        if (datos.errors && typeof datos.errors === 'object') {
            const errores = Object.values(datos.errors).flat().filter(Boolean);
            if (errores.length)
                return errores.join(' ');
        }
    }

    const mensajes = {
        400: 'Los datos enviados no son válidos. Revisa la información e inténtalo nuevamente.',
        401: 'No fue posible iniciar sesión. Comprueba tu correo y contraseña.',
        404: 'No se encontró la información solicitada.',
        409: 'La operación entra en conflicto con un registro existente. Comprueba la disponibilidad e inténtalo nuevamente.',
        500: 'Ocurrió un error en el servidor. Inténtalo más tarde.'
    };

    return mensajes[status] || `La API respondió con el código HTTP ${status}.`;
}

class ApiCliente {
    #urlBase;
    #obtenerToken;

    constructor(urlBase, obtenerToken = () => null) {
        this.#urlBase = String(urlBase).replace(/\/$/, '');
        this.#obtenerToken = obtenerToken;
    }

    async Solicitar(metodo, ruta, datos) {
        const headers = { Accept: 'application/json' };
        if (datos !== undefined)
            headers['Content-Type'] = 'application/json';

        const token = this.#obtenerToken();
        if (token)
            headers.Authorization = `Bearer ${token}`;

        const controlador = new AbortController();
        const temporizador = setTimeout(() => controlador.abort(), 15000);

        try {
            let respuesta;
            try {
                respuesta = await fetch(`${this.#urlBase}/${String(ruta).replace(/^\//, '')}`, {
                    method: metodo,
                    headers,
                    body: datos === undefined ? undefined : JSON.stringify(datos),
                    signal: controlador.signal
                });
            }
            catch (error) {
                if (error.name === 'AbortError')
                    throw new Error('La API tardó demasiado en responder.');
                if (error instanceof TypeError) {
                    throw new Error('No se pudo conectar con la API. Comprueba que esté ejecutándose, que el certificado HTTPS sea confiable y que permita solicitudes desde el frontend (CORS).');
                }
                throw error;
            }

            const texto = await respuesta.text();
            let contenido = null;
            if (texto) {
                try {
                    contenido = JSON.parse(texto);
                }
                catch {
                    contenido = texto;
                }
            }

            if (!respuesta.ok)
                throw new ApiError(respuesta.status, MensajeErrorApi(contenido, respuesta.status), contenido);

            if (respuesta.status === 204 || respuesta.status === 205)
                return null;

            return contenido;
        }
        finally {
            clearTimeout(temporizador);
        }
    }

    Obtener(ruta) {
        return this.Solicitar('GET', ruta);
    }

    Crear(ruta, datos) {
        return this.Solicitar('POST', ruta, datos);
    }

    Actualizar(ruta, datos) {
        return this.Solicitar('PUT', ruta, datos);
    }

    Cancelar(ruta) {
        return this.Solicitar('PUT', ruta);
    }

    Eliminar(ruta) {
        return this.Solicitar('DELETE', ruta);
    }
}

const apiCliente = new ApiCliente(API_BASE_URL);
