/* Vista del chef | Consulta órdenes activas y actualiza su estado. */

ValidarAcceso('Chef');

const API_URL = 'https://localhost:7152/api/Ordenes';

document.addEventListener('DOMContentLoaded', () => {
    cargarOrdenes();
    // Actualiza la lista de órdenes cada 15 segundos.
    setInterval(cargarOrdenes, 15000);
});

/** Obtiene las órdenes registradas en la API. */
async function cargarOrdenes() {
    const contenedor = document.getElementById('contenedor-ordenes');

    try {
        const respuesta = await fetch(API_URL);
        if (!respuesta.ok) {
            throw new Error('Error al cargar las órdenes');
        }

        const ordenes = await respuesta.json();
        renderizarOrdenes(ordenes);
    }
    catch (error) {
        contenedor.innerHTML = `
            <p class="dash-message dash-message--error">
                No se pudieron cargar las órdenes. Revisa que la API esté encendida.
            </p>
        `;
    }
}

/** Muestra únicamente las órdenes abiertas o que están en cocina. */
function renderizarOrdenes(ordenes) {
    const contenedor = document.getElementById('contenedor-ordenes');
    const activas = ordenes.filter(orden =>
        orden.estado === 'Abierta' || orden.estado === 'EnCocina'
    );

    if (activas.length === 0) {
        contenedor.innerHTML = `
            <p class="dash-message dash-message--empty">
                No hay órdenes pendientes ahora mismo. ☕
            </p>
        `;
        return;
    }

    contenedor.innerHTML = activas.map(orden => {
        const badgeClass = orden.estado === 'Abierta'
            ? 'estado-abierta'
            : 'estado-encocina';
        const botonHtml = orden.estado === 'Abierta'
            ? `<button class="btn-accion" onclick="cambiarEstado(${orden.id}, 'EnCocina')">Comenzar a preparar</button>`
            : `<button class="btn-accion verde" onclick="cambiarEstado(${orden.id}, 'Lista')">Marcar como lista</button>`;

        return `
            <article class="dash-card order-card">
                <div class="dash-header-card">
                    <span class="dash-id">Orden #${orden.id}</span>
                    <span class="dash-info">${FormatearHora(orden.fechaHora)}</span>
                </div>
                <div class="dash-info order-meta">
                    <strong>Mesa:</strong> ${orden.mesaId}
                </div>
                <span class="estado-badge ${badgeClass}">${orden.estado}</span>
                <ul class="dash-lista">
                    <li>
                        <span>Total a cobrar:</span>
                        <strong>$${orden.total.toFixed(2)}</strong>
                    </li>
                </ul>
                ${botonHtml}
            </article>
        `;
    }).join('');
}

/** Envía a la API el nuevo estado de una orden. */
async function cambiarEstado(idOrden, nuevoEstado) {
    try {
        const respuesta = await fetch(
            `${API_URL}/${idOrden}/estado?nuevoEstado=${nuevoEstado}`,
            {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' }
            }
        );

        if (!respuesta.ok) {
            throw new Error('Error al actualizar el estado');
        }

        await cargarOrdenes();
    }
    catch (error) {
        alert('No se pudo cambiar el estado de la orden.');
    }
}
