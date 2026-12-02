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
    public class PlatosController : ControllerBase
    {
        private readonly IPlatoService _servicio;

        public PlatosController(IPlatoService servicio)
        {
            _servicio = servicio;
        }

        [HttpGet]
        [ProducesResponseType<IReadOnlyList<PlatoDto>>(StatusCodes.Status200OK)]
        public async Task<ActionResult<IReadOnlyList<PlatoDto>>> ObtenerTodos()
        {
            return Ok(await _servicio.ObtenerTodosAsync()); // 200 OK
        }

        [HttpGet("{id:int}")]
        [ProducesResponseType<PlatoDto>(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<PlatoDto>> ObtenerPorId(int id)
        {
            var plato = await _servicio.ObtenerPorIdAsync(id);
            return plato is null ? NotFound(new { mensaje = "Plato no encontrado." }) : Ok(plato); // 404 o 200
        }

        [HttpPost]
        [ProducesResponseType<PlatoDto>(StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<ActionResult<PlatoDto>> Crear(GuardarPlatoDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState); // 400

            try
            {
                var creado = await _servicio.CrearAsync(dto);
                return CreatedAtAction(nameof(ObtenerPorId), new { id = creado.Id }, creado); // 201
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { mensaje = ex.Message }); // 400 (Categoría no existe)
            }
        }

        [HttpPut("{id:int}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> Actualizar(int id, GuardarPlatoDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState); // 400

            try
            {
                bool actualizado = await _servicio.ActualizarAsync(id, dto);
                if (!actualizado) return NotFound(new { mensaje = "Plato no encontrado." }); // 404

                return NoContent(); // 204
            }
            catch (ArgumentException ex)
            {
                return BadRequest(new { mensaje = ex.Message }); // 400
            }
        }

        [HttpDelete("{id:int}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [ProducesResponseType(StatusCodes.Status409Conflict)]
        public async Task<IActionResult> Eliminar(int id)
        {
            try
            {
                bool eliminado = await _servicio.EliminarAsync(id);
                if (!eliminado) return NotFound(new { mensaje = "Plato no encontrado." }); // 404

                return NoContent(); // 204
            }
            catch (InvalidOperationException ex)
            {
                return Conflict(new { mensaje = ex.Message }); // 409 (Tiene ventas)
            }
        }
    }
}