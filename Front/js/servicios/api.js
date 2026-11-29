// Cliente HTTP reutilizable. Configurar URL y rutas con el equipo de backend.
// No se realizan peticiones reales desde el modo demostración.
class ApiCliente {
    #urlBase;
    #obtenerToken;
    constructor(urlBase, obtenerToken = () => null) {
        this.#urlBase = urlBase.replace(/\/$/, '');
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
            const respuesta = await fetch(`${this.#urlBase}/${ruta.replace(/^\//, '')}`, {
                method: metodo,
                headers,
                body: datos === undefined ? undefined : JSON.stringify(datos),
                signal: controlador.signal
            });
            if (!respuesta.ok)
                throw new Error(`Error HTTP ${respuesta.status}`);
            if (respuesta.status === 204)
                return null;
            const texto = await respuesta.text();
            return texto ? JSON.parse(texto) : null;
        }
        catch (error) {
            if (error.name === 'AbortError')
                throw new Error('La API tardó demasiado en responder.');
            throw error;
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
    Eliminar(ruta) {
        return this.Solicitar('DELETE', ruta);
    }
}
