using Microsoft.AspNetCore.Mvc;
using VidaBella.DTOs;
using VidaBella.Services;

namespace VidaBella.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UsuariosController : ControllerBase
    {
        private readonly IUsuarioService _servicio;

        public UsuariosController(IUsuarioService servicio)
        {
            _servicio = servicio;
        }

        // 1. GET: api/usuarios
        [HttpGet]
        [ProducesResponseType<IReadOnlyList<UsuarioDto>>(StatusCodes.Status200OK)]
        public async Task<ActionResult<IReadOnlyList<UsuarioDto>>> ObtenerTodos()
        {
            var usuarios = await _servicio.ObtenerTodosAsync();
            return Ok(usuarios); // 200 OK
        }

        // 2. GET: api/usuarios/{id}
        [HttpGet("{id:int}")]
        [ProducesResponseType<UsuarioDto>(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<UsuarioDto>> ObtenerPorId(int id)
        {
            var usuario = await _servicio.ObtenerPorIdAsync(id);

            if (usuario is null)
            {
                return NotFound(new { mensaje = "Usuario no encontrado." }); // 404
            }

            return Ok(usuario); // 200 OK
        }

        // 3. POST: api/usuarios
        [HttpPost]
        [ProducesResponseType<UsuarioDto>(StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status409Conflict)]
        public async Task<ActionResult<UsuarioDto>> Crear(GuardarUsuarioDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState); // 400

            try
            {
                var creado = await _servicio.CrearAsync(dto);
                return CreatedAtAction(nameof(ObtenerPorId), new { id = creado.Id }, creado); // 201
            }
            catch (InvalidOperationException ex) // Atrapa el error de email duplicado
            {
                return Conflict(new { mensaje = ex.Message }); // 409
            }
        }

        // 4. PUT: api/usuarios/{id}
        [HttpPut("{id:int}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [ProducesResponseType(StatusCodes.Status409Conflict)]
        public async Task<IActionResult> Actualizar(int id, GuardarUsuarioDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState); // 400

            try
            {
                bool actualizado = await _servicio.ActualizarAsync(id, dto);
                if (!actualizado)
                {
                    return NotFound(new { mensaje = "Usuario no encontrado." }); // 404
                }
                return NoContent(); // 204
            }
            catch (InvalidOperationException ex) // Atrapa el error de email duplicado
            {
                return Conflict(new { mensaje = ex.Message }); // 409
            }
        }

        // 5. DELETE: api/usuarios/{id}
        [HttpDelete("{id:int}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> Eliminar(int id)
        {
            bool eliminado = await _servicio.EliminarAsync(id);

            if (!eliminado)
            {
                return NotFound(new { mensaje = "Usuario no encontrado." }); // 404
            }

            return NoContent(); // 204
        }
    }
}