// Ejecutar con Node.js: node pruebas/modelos-servicios.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const memory = new Map();
const peticiones = [];
const context = vm.createContext({
    console, Intl, Date, Math, AbortController, setTimeout, clearTimeout, FormData,
    localStorage: {
        getItem: clave => memory.get(clave) ?? null,
        setItem: (clave, valor) => memory.set(clave, valor)
    },
    fetch: async (url, opciones) => {
        peticiones.push({ url, ...opciones });
        return { ok: true, status: 200, text: async () => '{"ok":true}' };
    },
    assert
});
for (const archivo of [
    'modelos/modelos.js', 'datos/catalogo.js', 'servicios/almacenamiento.js',
    'servicios/cuentaServicio.js', 'servicios/reservaServicio.js', 'servicios/api.js'
]) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '../js', archivo), 'utf8'), context);
}
(async () => {
    await vm.runInContext(`(async () => {
        assert.equal(dishes.length, 27);
        // Herencia y polimorfismo sobre la colección real del menú.
        const general = dishes.find(p => p.id === 1);
        const regional = dishes.find(p => p.id === 19);
        const bebidaRegional = dishes.find(p => p.id === 27);
        assert.ok(regional instanceof ProductoMenu);
        assert.ok(regional instanceof ProductoRegional);
        assert.ok(bebidaRegional instanceof ProductoRegional);
        assert.equal(general.EsEspecialidad(), false);
        assert.equal(regional.EsEspecialidad(), true);
        assert.equal(general.DisponibleEn(0), true);
        assert.equal(regional.DisponibleEn(0), false);
        assert.equal(regional.DisponibleEn(2), true);
        assert.equal(bebidaRegional.DisponibleEn(2), true);
        assert.equal(bebidaRegional.DisponibleEn(1), false);
        assert.equal(regional.ObtenerImagen(), 'assets/platillos/tacos-de-bulgogi-y-kimchi.jpg');
        // Los datos privados no se alteran mediante propiedades externas.
        const precioOriginal = general.ObtenerPrecio(branches[0], 'es');
        general.usd = 0;
        assert.equal(general.ObtenerPrecio(branches[0], 'es'), precioOriginal);
        assert.ok(Object.isFrozen(general.name));
        assert.throws(() => general.name.push('Cambio'));
        assert.throws(() => new ProductoMenu({ usd: -1 }), /Precio base/);
        for (let i = 0; i < 3; i++) {
            assert.equal(dishes.filter(plato => plato.DisponibleEn(i)).length, 19);
        }
        assert.equal(branches[0].moneda.Convertir(12), 12);
        assert.ok(Math.abs(branches[1].moneda.Convertir(12) - 11.04) < 0.0001);
        assert.equal(branches[2].moneda.Convertir(12), 16086);
        const formulario = new FormData();
        formulario.set('name', 'Cliente Prueba');
        formulario.set('email', 'cliente@example.com');
        formulario.set('phone', '60000000');
        const usuario = cuentaServicio.IniciarSesion(formulario, true);
        assert.equal(usuario.email, 'cliente@example.com');
        assert.equal(JSON.parse(JSON.stringify(usuario)).email, usuario.email);
        assert.ok(cuentaServicio.ObtenerSesion() instanceof Usuario);
        assert.equal(Object.keys(usuario).length, 0);
        assert.throws(() => cuentaServicio.IniciarSesion(formulario, true));
        cuentaServicio.CerrarSesion();
        assert.equal(cuentaServicio.ObtenerSesion(), null);
        cuentaServicio.IniciarSesion(formulario, false);
        const fecha = '2099-12-01';
        const reserva = reservaServicio.Crear({ branch: 0, date: fecha, time: '18:00', guests: 2, meal: 'Cena', allergies: '' }, usuario, '2026-01-01');
        assert.equal(reserva.status, 'Pendiente');
        assert.throws(() => reservaServicio.Modificar(reserva.id, { guests: 9 }, usuario, '2026-01-01'));
        reservaServicio.Modificar(reserva.id, { guests: 3 }, usuario, '2026-01-01');
        assert.equal(reservaServicio.Listar()[0].guests, 3);
        assert.throws(() => reservaServicio.Cancelar(reserva.id, { email: 'otro@example.com' }));
        reservaServicio.Cancelar(reserva.id, usuario);
        assert.equal(reservaServicio.Listar()[0].status, 'Cancelada');
        const api = new ApiCliente('https://example.invalid/api');
        await api.Obtener('prueba');
        await api.Crear('prueba', { nombre: 'ejemplo' });
        await api.Actualizar('prueba/1', { nombre: 'editado' });
        await api.Eliminar('prueba/1');
    })()`, context);
    assert.deepEqual(peticiones.map(p => p.method), ['GET', 'POST', 'PUT', 'DELETE']);
    assert.equal(peticiones[1].headers['Content-Type'], 'application/json');
    console.log('Pruebas de POO, modelos, servicios y cliente HTTP simulado: correctas.');
})().catch(error => { console.error(error); process.exitCode = 1; });
