using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using VidaBella.Data;
using VidaBella.DTOs;

namespace VidaBella.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ReportesController : ControllerBase
    {
        private readonly RestauranteDbContext _contexto;

        public ReportesController(RestauranteDbContext contexto)
        {
            _contexto = contexto;
        }

        [HttpGet("ventas")]
        [ProducesResponseType<IReadOnlyList<ReporteSucursalDto>>(StatusCodes.Status200OK)]
        public async Task<IActionResult> ObtenerVentasPorSucursal()
        {
            var reporte = await _contexto.ReporteSucursal
                .FromSqlRaw("EXEC sp_ReporteVentasPorSucursal")
                .ToListAsync();

            return Ok(reporte); // 200 OK
        }
    }
}