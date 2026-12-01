using Microsoft.AspNetCore.Mvc;
using VidaBella.DTOs;
using VidaBella.Services;

namespace VidaBella.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OrdenesController : ControllerBase
    {
        private readonly IOrdenService _servicio;

        public OrdenesController(IOrdenService servicio) => _servicio = servicio;

        [HttpPost]
        public async Task<IActionResult> Crear(GuardarOrdenDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);
            try
            {
                var creada = await _servicio.CrearAsync(dto);
                return Ok(creada);
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { mensaje = ex.Message }); // 400
            }
            catch (InvalidOperationException ex)
            {
                return Conflict(new { mensaje = ex.Message }); // 409
            }
        }

        [HttpPut("{id}/estado")]
        public async Task<IActionResult> CambiarEstado(int id, [FromQuery] string nuevoEstado)
        {
            var cambiado = await _servicio.CambiarEstadoAsync(id, nuevoEstado);
            return cambiado ? NoContent() : NotFound();
        }

        [HttpGet]
        [ProducesResponseType<IReadOnlyList<OrdenDto>>(StatusCodes.Status200OK)]
        public async Task<ActionResult<IReadOnlyList<OrdenDto>>> ObtenerTodas()
        {
            return Ok(await _servicio.ObtenerTodasAsync());
        }
    }
}
