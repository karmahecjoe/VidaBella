// Ejecutar con Node.js desde Front: node pruebas/modelos-servicios.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const peticiones = [];
const reservasDb = [];
const estadoSimulacion = { conflictoSiguienteReserva: false };
let siguienteIdReserva = 100;

function respuesta(status, datos) {
    return {
        ok: status >= 200 && status < 300,
        status,
        text: async () => datos === null || datos === undefined ? '' : JSON.stringify(datos)
    };
}

async function fetchSimulado(url, opciones = {}) {
    peticiones.push({ url, ...opciones });
    const ruta = new URL(url).pathname;
    const metodo = opciones.method || 'GET';

    if (metodo === 'GET' && ruta === '/api/Platos') {
        return respuesta(200, [
            { id: 1, nombre: 'Tacos al pastor', descripcion: 'Carne y piña.', precioBaseUsd: 12, disponible: true, esVegetariano: false, tieneAlergenos: true, categoriaId: 1 },
            { id: 19, nombre: 'Tacos de bulgogi y kimchi', descripcion: 'Res coreana y kimchi.', precioBaseUsd: 14, disponible: true, esVegetariano: false, tieneAlergenos: true, categoriaId: 1 }
        ]);
    }

    if (metodo === 'POST' && ruta === '/api/Usuarios') {
        const body = JSON.parse(opciones.body);
        return respuesta(201, { id: 7, nombre: body.nombre, email: body.email, rol: 'Cliente', estado: 'Activo' });
    }

    if (metodo === 'POST' && ruta === '/api/Auth/login') {
        const body = JSON.parse(opciones.body);
        if (body.password === 'incorrecta')
            return respuesta(401, { mensaje: 'Correo o contraseña incorrectos.' });
        return respuesta(200, { id: 7, nombre: 'Cliente Prueba', email: body.email, rol: 'Cliente', estado: 'Activo' });
    }

    if (metodo === 'GET' && ruta === '/api/test-400')
        return respuesta(400, { mensaje: 'Datos inválidos.' });
    if (metodo === 'GET' && ruta === '/api/test-500')
        return respuesta(500, { mensaje: 'Error interno de prueba.' });

    if (metodo === 'PUT' && ruta === '/api/Usuarios/7')
        return respuesta(204, null);

    if (metodo === 'GET' && ruta === '/api/Mesas') {
        return respuesta(200, [
            { id: 1, sucursalId: 1, numeroMesa: 1, capacidad: 2, estado: 'Libre' },
            { id: 2, sucursalId: 1, numeroMesa: 2, capacidad: 4, estado: 'Libre' },
            { id: 3, sucursalId: 2, numeroMesa: 1, capacidad: 2, estado: 'Libre' }
        ]);
    }

    if (metodo === 'GET' && ruta === '/api/Reservas')
        return respuesta(200, reservasDb);

    if (metodo === 'POST' && ruta === '/api/Reservas') {
        if (estadoSimulacion.conflictoSiguienteReserva) {
            estadoSimulacion.conflictoSiguienteReserva = false;
            return respuesta(409, { mensaje: 'La mesa ya está reservada para esa fecha y hora.' });
        }
        const body = JSON.parse(opciones.body);
        const creada = {
            id: siguienteIdReserva++,
            sucursalId: body.sucursalId,
            nombreCliente: 'Cliente Prueba',
            mesaId: body.mesaId,
            fechaHoraReserva: body.fechaHoraReserva,
            cantidadComensales: body.cantidadComensales,
            estadoReserva: 'Pendiente'
        };
        reservasDb.push(creada);
        return respuesta(200, creada);
    }

    if (metodo === 'PUT' && ruta.startsWith('/api/Reservas/') && ruta.endsWith('/cancelar')) {
        const id = Number(ruta.split('/')[3]);
        const reserva = reservasDb.find(item => item.id === id);
        if (!reserva)
            return respuesta(404, { mensaje: 'Reserva no encontrada.' });
        reserva.estadoReserva = 'Cancelada';
        return respuesta(204, null);
    }

    return respuesta(404, { mensaje: `Ruta simulada no encontrada: ${metodo} ${ruta}` });
}

const dir = path.join(__dirname, '../js');
const context = vm.createContext({
    console,
    Intl,
    Date,
    Math,
    Number,
    Object,
    Array,
    String,
    Set,
    Map,
    RegExp,
    Error,
    RangeError,
    AbortController,
    setTimeout,
    clearTimeout,
    FormData,
    window: { BUENAVIDA_API_URL: 'https://localhost:7152' },
    sessionStorage: {
        datos: {},
        setItem(clave, valor) { this.datos[clave] = String(valor); },
        getItem(clave) { return this.datos[clave] ?? null; },
        removeItem(clave) { delete this.datos[clave]; }
    },
    fetch: fetchSimulado,
    reservasDb,
    estadoSimulacion,
    assert
});

for (const archivo of [
    'modelos/modelos.js',
    'datos/catalogo.js',
    'servicios/api.js',
    'servicios/cuentaServicio.js',
    'servicios/reservaServicio.js'
]) {
    vm.runInContext(fs.readFileSync(path.join(dir, archivo), 'utf8'), context, { filename: archivo });
}

(async () => {
    await vm.runInContext(`(async () => {
        // POO: encapsulamiento, herencia y polimorfismo existentes.
        const moneda = new Moneda('EUR', 0.92);
        assert.ok(Math.abs(moneda.Convertir(10) - 9.2) < 0.000001);
        const usuarioDemo = new Usuario('Prueba', 'prueba@example.com');
        assert.equal(usuarioDemo.email, 'prueba@example.com');

        // El catálogo se obtiene desde GET /api/Platos.
        await CargarCatalogo();
        assert.equal(dishes.length, 2);
        assert.equal(dishes.find(p => p.id === 1).name[0], 'Tacos al pastor');
        assert.equal(dishes.find(p => p.id === 19).EsEspecialidad(), true);
        assert.equal(dishes.find(p => p.id === 19).DisponibleEn(2), true);

        // Registro e inicio de sesión llaman a la API.
        const fd = new FormData();
        fd.set('name', 'Cliente Prueba');
        fd.set('email', 'cliente@example.com');
        fd.set('phone', '60000000');
        fd.set('password', 'clave123');
        const usuario = await cuentaServicio.IniciarSesion(fd, true);
        assert.equal(usuario.id, 7);
        assert.equal(usuario.email, 'cliente@example.com');
        assert.equal(cuentaServicio.ObtenerSesion().id, 7);
        const perfil = new FormData();
        perfil.set('name', 'Cliente Prueba Editado');
        perfil.set('phone', '61111111');
        perfil.set('password', 'clave123');
        const usuarioActualizado = await cuentaServicio.ActualizarPerfil(usuario, perfil);
        assert.equal(usuarioActualizado.name, 'Cliente Prueba Editado');

        // Crear, listar y cancelar reservas mediante endpoints.
        const datosReserva = { branch: 0, date: '2099-12-01', time: '18:00', guests: 2, meal: 'Cena', allergies: '' };
        const creada = await reservaServicio.Crear(datosReserva, usuario, '2026-01-01');
        assert.equal(creada.status, 'Pendiente');
        assert.equal(creada.branch, 0);
        const lista = await reservaServicio.Listar(usuario);
        assert.equal(lista.length, 1);
        assert.equal(lista[0].id, '100');
        await reservaServicio.Cancelar(lista[0].id, usuario);
        assert.equal(reservasDb[0].estadoReserva, 'Cancelada');

        // El cliente conserva los códigos HTTP y los mensajes de error.
        await assert.rejects(
            () => apiCliente.Obtener('/api/test-400'),
            error => error.status === 400 && /Datos inválidos/.test(error.message)
        );
        await assert.rejects(
            () => apiCliente.Obtener('/api/test-500'),
            error => error.status === 500 && /Error interno/.test(error.message)
        );
        await assert.rejects(
            () => apiCliente.Obtener('/api/no-existe'),
            error => error.status === 404
        );
        const loginIncorrecto = new FormData();
        loginIncorrecto.set('email', 'cliente@example.com');
        loginIncorrecto.set('password', 'incorrecta');
        await assert.rejects(
            () => cuentaServicio.IniciarSesion(loginIncorrecto, false),
            error => error.status === 401
        );

        // La API puede devolver 409 y el cliente conserva el código y el mensaje.
        estadoSimulacion.conflictoSiguienteReserva = true;
        await assert.rejects(
            () => reservaServicio.Crear(datosReserva, usuario, '2026-01-01'),
            error => error.status === 409 && /mesa ya está reservada/i.test(error.message)
        );
    })()`, context);

    const rutas = peticiones.map(p => `${p.method || 'GET'} ${new URL(p.url).pathname}`);
    assert.ok(rutas.includes('GET /api/Platos'));
    assert.ok(rutas.includes('POST /api/Usuarios'));
    assert.ok(rutas.includes('PUT /api/Usuarios/7'));
    assert.ok(rutas.includes('GET /api/Mesas'));
    assert.ok(rutas.includes('POST /api/Reservas'));
    assert.ok(rutas.includes('PUT /api/Reservas/100/cancelar'));

    const cuenta = fs.readFileSync(path.join(dir, 'servicios/cuentaServicio.js'), 'utf8');
    const reservas = fs.readFileSync(path.join(dir, 'servicios/reservaServicio.js'), 'utf8');
    assert.doesNotMatch(cuenta, /localStorage|store\.Guardar|store\.Obtener/);
    assert.doesNotMatch(reservas, /localStorage|store\.Guardar|store\.Obtener/);

    console.log('Pruebas de integración simulada: catálogo, cuenta, reservas y HTTP 409 correctas.');
})().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
