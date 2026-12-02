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
    public class MesasController : ControllerBase
    {
        private readonly IMesaService _servicio;

        public MesasController(IMesaService servicio) => _servicio = servicio;

        [HttpGet]
        public async Task<IActionResult> ObtenerTodas() => Ok(await _servicio.ObtenerTodasAsync());

        [HttpPost]
        public async Task<IActionResult> Crear(GuardarMesaDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);
            try
            {
                var creada = await _servicio.CrearAsync(dto);
                return Ok(creada); // 201 simplificado para ahorrar tiempo
            }
            catch (InvalidOperationException ex)
            {
                return Conflict(new { mensaje = ex.Message }); // 409
            }
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Eliminar(int id)
        {
            try
            {
                var eliminada = await _servicio.EliminarAsync(id);
                return eliminada ? NoContent() : NotFound();
            }
            catch (InvalidOperationException ex)
            {
                return Conflict(new { mensaje = ex.Message }); // 409
            }
        }
        [HttpPut("{id:int}/estado")]
        public async Task<IActionResult> ActualizarEstado(int id, [FromBody] string nuevoEstado)
        {
            var actualizado = await _servicio.ActualizarEstadoAsync(id, nuevoEstado);
            return actualizado ? NoContent() : NotFound(new { mensaje = "Mesa no encontrada" });
        }
    }
}
