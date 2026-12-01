// Entidades del lado del cliente. No sustituyen las entidades de C#.
class Moneda {
    #tasaCambio;
    constructor(codigo, tasaCambio) {
        if (!Number.isFinite(tasaCambio) || tasaCambio <= 0) {
            throw new RangeError('Tasa de cambio inválida.');
        }
        this.codigo = codigo;
        this.#tasaCambio = tasaCambio;
        this.decimales = codigo === 'KRW' ? 0 : 2;
    }
    Convertir(precioUsd) {
        return precioUsd * this.#tasaCambio;
    }
    Formatear(precioUsd, idioma) {
        const locales = {
            es: 'es-PA', en: 'en-US', ko: 'ko-KR'
        };
        const simbolos = {
            USD: '$', EUR: '€', KRW: '₩'
        };
        const importe = new Intl.NumberFormat(locales[idioma], {
            minimumFractionDigits: this.decimales,
            maximumFractionDigits: this.decimales
        }).format(this.Convertir(precioUsd));
        return `${simbolos[this.codigo]}${importe} ${this.codigo}`;
    }
}
class Sucursal {
    constructor(datos) {
        Object.assign(this, datos);
        this.moneda = new Moneda(datos.currency, datos.rate);
    }
}
// Los productos de la carta comparten precio, traducciones e imagen.
class ProductoMenu {
    #datos;

    constructor(datos) {
        if (!Number.isFinite(datos.usd) || datos.usd < 0) {
            throw new RangeError('Precio base inválido.');
        }
        this.#datos = Object.freeze({
            id: datos.id,
            cat: datos.cat,
            asset: datos.asset,
            ext: datos.ext || 'jpg',
            usd: datos.usd,
            name: Object.freeze([...datos.name]),
            desc: Object.freeze([...datos.desc])
        });
    }

    get id() { return this.#datos.id; }
    get cat() { return this.#datos.cat; }
    get name() { return this.#datos.name; }
    get desc() { return this.#datos.desc; }

    ObtenerPrecio(sucursal, idioma) {
        return sucursal.moneda.Formatear(this.#datos.usd, idioma);
    }

    ObtenerImagen() {
        return `assets/${this.#datos.asset}.${this.#datos.ext}`;
    }

    DisponibleEn(indiceSucursal) {
        return true;
    }

    EsEspecialidad() {
        return false;
    }
}

// Una especialidad hereda las funciones del catálogo y restringe su disponibilidad.
class ProductoRegional extends ProductoMenu {
    #sucursal;

    constructor(datos) {
        super(datos);
        if (!Number.isInteger(datos.branch) || datos.branch < 0) {
            throw new RangeError('Sucursal inválida para la especialidad.');
        }
        this.#sucursal = datos.branch;
    }

    DisponibleEn(indiceSucursal) {
        return this.#sucursal === indiceSucursal;
    }

    EsEspecialidad() {
        return true;
    }
}

class Usuario {
    #nombre;
    #correo;
    #telefono;

    constructor(nombre, email, telefono = '') {
        this.#nombre = nombre.trim();
        this.#correo = email.trim().toLowerCase();
        this.#telefono = telefono.trim();
        if (!this.#nombre || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.#correo)) {
            throw new Error('Nombre o correo inválido.');
        }
    }

    get name() { return this.#nombre; }
    get email() { return this.#correo; }
    get phone() { return this.#telefono; }

    // Conserva el formato de almacenamiento utilizado por la versión anterior.
    toJSON() {
        return { name: this.name, email: this.email, phone: this.phone };
    }
}

class Reserva {
    constructor(datos) {
        Object.assign(this, datos);
    }
    static DesdeFormulario(formulario) {
        const datos = new FormData(formulario);
        return new Reserva({
            branch: Number(datos.get('branch')),
            date: String(datos.get('date') || ''),
            time: String(datos.get('time') || ''),
            guests: Number(datos.get('guests')),
            meal: String(datos.get('meal') || ''),
            allergies: String(datos.get('allergies') || '')
        });
    }
    Validar(sucursales, fechaActual) {
        const sucursal = sucursales[this.branch];
        const fecha = new Date(`${this.date}T${this.time}:00`);
        return Number.isInteger(this.branch) && Boolean(sucursal) &&
            /^\d{4}-\d{2}-\d{2}$/.test(this.date) && this.date >= fechaActual &&
            /^\d{2}:\d{2}$/.test(this.time) && !Number.isNaN(fecha.getTime()) &&
            fecha.getTime() > Date.now() && Number.isInteger(this.guests) &&
            this.guests >= 1 && this.guests <= sucursal.max &&
            this.allergies.length <= 255;
    }
    Cancelar() {
        this.status = 'Cancelada';
    }
}
