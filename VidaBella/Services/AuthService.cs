using Microsoft.EntityFrameworkCore;
using VidaBella.Data;
using VidaBella.DTOs;

namespace VidaBella.Services
{
    public class AuthService : IAuthService
    {
        private readonly RestauranteDbContext _contexto;

        public AuthService(RestauranteDbContext contexto)
        {
            _contexto = contexto;
        }

        public async Task<UsuarioDto?> LoginAsync(LoginDto dto)
        {
            // Buscamos el usuario por email e incluimos su Rol
            var usuario = await _contexto.Usuarios
                .Include(u => u.Rol)
                .FirstOrDefaultAsync(u => u.Email == dto.Email);

            // Si no existe o la contraseña no coincide, devolvemos null
            if (usuario == null || usuario.PasswordHash != dto.Password)
            {
                return null;
            }

            // Si está inactivo, no lo dejamos entrar
            if (usuario.Estado == "Inactivo")
            {
                return null;
            }

            // Devolvemos el record (usando paréntesis)
            return new UsuarioDto(
                usuario.Id,
                usuario.Nombre,
                usuario.Email,
                usuario.Rol.Nombre,
                usuario.Estado
            );
        }
    }
}