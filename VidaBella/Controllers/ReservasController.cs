//Issac Cisneros 8-135-1980
//Gian Saravia 8-1033-2310
//Hector Garcia 4-830-1255
//Luis Miranda 8-994-1524
using Microsoft.AspNetCore.Mvc;
using VidaBella.DTOs;
using VidaBella.Services;

namespace VidaBella.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ReservasController : ControllerBase
    {
        private readonly IReservaService _servicio;

        public ReservasController(IReservaService servicio) => _servicio = servicio;

        [HttpGet]
        public async Task<IActionResult> ObtenerTodas() => Ok(await _servicio.ObtenerTodasAsync());

        [HttpPost]
        public async Task<IActionResult> Crear(GuardarReservaDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);
            try
            {
                var creada = await _servicio.CrearAsync(dto);
                return Ok(creada);
            }
            catch (InvalidOperationException ex)
            {
                return Conflict(new { mensaje = ex.Message }); // 409 (Mesa ocupada)
            }
        }

        [HttpPut("{id}/cancelar")]
        public async Task<IActionResult> Cancelar(int id)
        {
            var cancelada = await _servicio.CancelarAsync(id);
            return cancelada ? NoContent() : NotFound();
        }
    }
}
