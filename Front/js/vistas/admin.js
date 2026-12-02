ValidarAcceso('Admin');

const API_REPORTES = "https://localhost:7152/api/Reportes/ventas";
const API_USUARIOS = "https://localhost:7152/api/Usuarios";

document.addEventListener("DOMContentLoaded", () => {
    cargarReportes();
    cargarUsuarios();
});

async function cargarReportes() {
    const tbody = document.querySelector('#tabla-reportes tbody');
    try {
        const res = await fetch(API_REPORTES);
        const reportes = await res.json();
        
        if (reportes.length === 0) {
            tbody.innerHTML = '<tr><td colspan="3">No hay datos de ventas aún.</td></tr>';
            return;
        }
        tbody.innerHTML = reportes.map(r => `
            <tr>
                <td>${r.sucursal}</td>
                <td>${r.cantidadOrdenes}</td>
                <td style="color: var(--green); font-weight: bold;">$${r.totalVentas.toFixed(2)}</td>
            </tr>
        `).join('');
    } catch (e) {
        tbody.innerHTML = '<tr><td colspan="3" style="color: red;">Error al cargar reportes.</td></tr>';
    }
}

async function cargarUsuarios() {
    const tbody = document.querySelector('#tabla-usuarios tbody');
    try {
        const res = await fetch(API_USUARIOS);
        const usuarios = await res.json();
        
        tbody.innerHTML = usuarios.map(u => `
            <tr>
                <td>${u.nombre}</td>
                <td>${u.email}</td>
                <td><span class="estado-badge" style="background:#333;">${u.rol}</span></td>
            </tr>
        `).join('');
    } catch (e) {
        tbody.innerHTML = '<tr><td colspan="3" style="color: red;">Error al cargar usuarios.</td></tr>';
    }
}