/* Vista del administrador | Consulta y presenta el reporte de ventas. */

ValidarAcceso('Admin');

const API_REPORTES = 'https://localhost:7152/api/Reportes/ventas';

document.addEventListener('DOMContentLoaded', cargarReportes);

/** Solicita a la API el resumen de ventas por sucursal. */
async function cargarReportes() {
    const tbody = document.querySelector('#tabla-reportes tbody');

    try {
        const respuesta = await fetch(API_REPORTES);
        if (!respuesta.ok) {
            throw new Error('Error al cargar reportes');
        }

        const reportes = await respuesta.json();

        if (reportes.length === 0) {
            tbody.innerHTML = '<tr><td colspan="3">No hay datos de ventas aún.</td></tr>';
            return;
        }

        tbody.innerHTML = reportes.map(reporte => `
            <tr>
                <td>${reporte.sucursal}</td>
                <td>${reporte.cantidadOrdenes}</td>
                <td class="report-total">$${reporte.totalVentas.toFixed(2)}</td>
            </tr>
        `).join('');
    }
    catch (error) {
        tbody.innerHTML = `
            <tr>
                <td class="dash-message--error" colspan="3">
                    Error al conectar con la API. Verifica el procedimiento almacenado en SQL.
                </td>
            </tr>
        `;
    }
}
