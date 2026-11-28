using Microsoft.AspNetCore.Mvc;
using VidaBella.DTOs;
using VidaBella.Services;

namespace VidaBella.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;

        public AuthController(IAuthService authService)
        {
            _authService = authService;
        }

        [HttpPost("login")]
        [ProducesResponseType<UsuarioDto>(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status401Unauthorized)]
        public async Task<IActionResult> Login(LoginDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState); // 400 por validaciones

            var usuario = await _authService.LoginAsync(dto);

            if (usuario == null)
            {
                // 401 Unauthorized
                return Unauthorized(new { mensaje = "Correo o contraseña incorrectos." });
            }

            // 200 OK con el record de salida
            return Ok(usuario);
        }
    }
}