/* Vista del mesero | Consulta las mesas y permite abrir una cuenta. */

ValidarAcceso('Mesero');

const API_MESAS = 'https://localhost:7152/api/Mesas';

document.addEventListener('DOMContentLoaded', cargarMesas);

/** Consulta a la API el estado actual de las mesas. */
async function cargarMesas() {
    const contenedor = document.getElementById('contenedor-mesas');

    try {
        const respuesta = await fetch(API_MESAS);
        if (!respuesta.ok) {
            throw new Error('Error al cargar las mesas');
        }

        const mesas = await respuesta.json();
        renderizarMesas(mesas);
    }
    catch (error) {
        contenedor.innerHTML = `
            <p class="dash-message dash-message--error">
                No se pudieron cargar las mesas.
            </p>
        `;
    }
}

/** Construye una tarjeta para cada mesa recibida desde la API. */
function renderizarMesas(mesas) {
    const contenedor = document.getElementById('contenedor-mesas');

    if (mesas.length === 0) {
        contenedor.innerHTML = `
            <p class="dash-message dash-message--empty">No hay mesas registradas.</p>
        `;
        return;
    }

    contenedor.innerHTML = mesas.map(mesa => {
        const estaLibre = mesa.estado === 'Libre';
        const claseEstado = estaLibre ? 'libre' : 'ocupada';

        return `
            <article class="dash-card mesa-card mesa-card--${claseEstado}">
                <div class="dash-header-card">
                    <span class="dash-id">Mesa #${mesa.numeroMesa}</span>
                    <span class="estado-badge mesa-status mesa-status--${claseEstado}">
                        ${mesa.estado}
                    </span>
                </div>
                <div class="dash-info">
                    <p><strong>Capacidad:</strong> ${mesa.capacidad} personas</p>
                    <p><strong>Ubicación:</strong> ${mesa.ubicacion || 'General'}</p>
                </div>
                <button class="btn-accion mesa-actions" onclick="tomarPedido(${mesa.id})">
                    ${estaLibre ? 'Abrir mesa y tomar pedido' : 'Ver cuenta / cobrar'}
                </button>
            </article>
        `;
    }).join('');
}

/** Punto de entrada para la futura creación de órdenes desde una mesa. */
function tomarPedido(idMesa) {
    alert(
        'Funcionalidad en desarrollo: aquí se abriría el menú para seleccionar platos '
        + `y crear la orden en la API para la mesa ${idMesa}.`
    );
}
