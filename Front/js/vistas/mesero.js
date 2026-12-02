ValidarAcceso('Mesero');

const API_MESAS = "https://localhost:7152/api/Mesas";
const API_PLATOS = "https://localhost:7152/api/Platos";
const API_ORDENES = "https://localhost:7152/api/Ordenes";

let mesaSeleccionada = 0;
let platosDisponibles = [];

document.addEventListener("DOMContentLoaded", cargarDatos);

async function cargarDatos() {
    await cargarMesas();
    await cargarPlatos();
}

async function cargarMesas() {
    const contenedor = document.getElementById('contenedor-mesas');
    try {
        const res = await fetch(API_MESAS);
        const mesas = await res.json();
        
        contenedor.innerHTML = mesas.map(mesa => {
            const color = mesa.estado === 'Libre' ? 'var(--green)' : 'var(--red)';
            return `
                <div class="dash-card" style="border-left: 5px solid ${color};">
                    <div class="dash-header-card">
                        <span class="dash-id">Mesa #${mesa.numeroMesa}</span>
                        <span class="estado-badge" style="background: ${color};">${mesa.estado}</span>
                    </div>
                    <div class="dash-info" style="margin-bottom: 15px;">
                        <p>Capacidad: ${mesa.capacidad} personas</p>
                        <p>Ubicación: ${mesa.ubicacion || 'General'}</p>
                    </div>
                    <button class="btn-accion" onclick="abrirModalPedido(${mesa.id}, '${mesa.estado}')">
                        ${mesa.estado === 'Libre' ? 'Abrir Mesa y Tomar Pedido' : 'Ver Cuenta / Cobrar'}
                    </button>
                </div>
            `;
        }).join('');
    } catch (e) {
        contenedor.innerHTML = '<p style="color: red;">Error al cargar mesas.</p>';
    }
}

async function cargarPlatos() {
    try {
        const res = await fetch(API_PLATOS);
        platosDisponibles = await res.json();
    } catch (e) {
        console.error("Error al cargar platos");
    }
}

function abrirModalPedido(idMesa, estado) {
    if (estado !== 'Libre') {
        alert("Esta mesa ya está ocupada. (Funcionalidad de cobro en desarrollo).");
        return;
    }

    mesaSeleccionada = idMesa;
    document.getElementById('modalMesaId').textContent = idMesa;
    
    // Llenar la lista de platos
    const lista = document.getElementById('listaPlatosModal');
    lista.innerHTML = platosDisponibles.map(p => `
        <div class="plato-item">
            <div>
                <strong>${p.nombre}</strong> <br>
                <small style="color:#aaa;">$${p.precioBaseUsd.toFixed(2)}</small>
            </div>
            <input type="checkbox" value="${p.id}" data-precio="${p.precioBaseUsd}" style="width: 20px; height: 20px;">
        </div>
    `).join('');

    document.getElementById('modalPedido').showModal();
}

async function crearOrden() {
    const checkboxes = document.querySelectorAll('#listaPlatosModal input[type="checkbox"]:checked');
    if (checkboxes.length === 0) {
        alert("Debes seleccionar al menos un plato.");
        return;
    }

    const detalles = [];
    checkboxes.forEach(cb => {
        detalles.push({
            platoId: Number(cb.value),
            cantidad: 1,
            notas: document.getElementById('notasPedido').value
        });
    });

    const payload = {
        sucursalId: 1, // Asumimos sucursal 1
        mesaId: mesaSeleccionada,
        meseroId: 1, // O el ID del usuario logueado
        clienteId: null,
        detalles: detalles
    };

    try {
        // 1. Crear la orden
        const res = await fetch(API_ORDENES, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!res.ok) throw new Error("Error al crear la orden");

        const resMesa = await fetch(`${API_MESAS}/${mesaSeleccionada}/estado`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify("Ocupada") // Enviamos el string como JSON
        });

        if (!resMesa.ok) console.warn("La orden se creó, pero no se pudo actualizar el estado de la mesa.");

        alert("¡Orden creada con éxito! La mesa ahora está ocupada y la cocina está preparando el pedido.");
        document.getElementById('modalPedido').close();
        
        // Recargar la lista de mesas para que se pinte de rojo
        await cargarMesas();

    } catch (e) {
        alert("No se pudo crear la orden. Revisa la consola.");
        console.error(e);
    }
}