// Adaptador local del prototipo. No almacena contraseñas.
class AlmacenamientoLocal {
    #prefijo;
    constructor(prefijo = 'bv-') {
        this.#prefijo = prefijo;
    }
    Obtener(clave, valorPredeterminado) {
        try {
            return JSON.parse(localStorage.getItem(this.#prefijo + clave)) ?? valorPredeterminado;
        }
        catch (error) {
            console.warn('No se pudo leer el almacenamiento local.', error);
            return valorPredeterminado;
        }
    }
    Guardar(clave, valor) {
        try {
            localStorage.setItem(this.#prefijo + clave, JSON.stringify(valor));
        }
        catch (error) {
            console.warn('No se pudo guardar el almacenamiento local.', error);
            throw new Error('El almacenamiento local no está disponible.');
        }
    }
}
const store = new AlmacenamientoLocal();
