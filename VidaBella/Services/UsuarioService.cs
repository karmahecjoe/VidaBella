using Microsoft.EntityFrameworkCore;
using VidaBella.Data;
using VidaBella.DTOs;
using VidaBella.Models;

namespace VidaBella.Services
{
    public class UsuarioService : IUsuarioService
    {
        private readonly RestauranteDbContext _contexto;

        public UsuarioService(RestauranteDbContext contexto)
        {
            _contexto = contexto;
        }

        public async Task<IReadOnlyList<UsuarioDto>> ObtenerTodosAsync()
        {
            return await _contexto.Usuarios
                .AsNoTracking()
                .Include(u => u.Rol)
                .Select(u => new UsuarioDto(
                    u.Id, u.Nombre, u.Email, u.Rol.Nombre, u.Estado
                ))
                .ToListAsync();
        }

        public async Task<UsuarioDto?> ObtenerPorIdAsync(int id)
        {
            var u = await _contexto.Usuarios
                .AsNoTracking()
                .Include(u => u.Rol)
                .FirstOrDefaultAsync(u => u.Id == id);

            if (u == null) return null;

            return new UsuarioDto(u.Id, u.Nombre, u.Email, u.Rol.Nombre, u.Estado);
        }

        public async Task<UsuarioDto> CrearAsync(GuardarUsuarioDto dto)
        {
            var emailExiste = await _contexto.Usuarios.AnyAsync(u => u.Email == dto.Email);
            if (emailExiste)
            {
                throw new InvalidOperationException("El email ya está registrado.");
            }

            var nuevo = new Usuario
            {
                Nombre = dto.Nombre,
                Email = dto.Email,
                PasswordHash = dto.Password,
                Telefono = dto.Telefono,
                RolId = dto.RolId,
                Estado = dto.Estado
            };

            _contexto.Usuarios.Add(nuevo);
            await _contexto.SaveChangesAsync();

            return (await ObtenerPorIdAsync(nuevo.Id))!;
        }

        public async Task<bool> ActualizarAsync(int id, GuardarUsuarioDto dto)
        {
            var usuario = await _contexto.Usuarios.FindAsync(id);
            if (usuario == null) return false;

            var emailEnUso = await _contexto.Usuarios.AnyAsync(u => u.Email == dto.Email && u.Id != id);
            if (emailEnUso)
            {
                throw new InvalidOperationException("El email ya está registrado por otro usuario.");
            }

            usuario.Nombre = dto.Nombre;
            usuario.Email = dto.Email;
            if (!string.IsNullOrEmpty(dto.Password))
            {
                usuario.PasswordHash = dto.Password;
            }
            usuario.Telefono = dto.Telefono;
            usuario.RolId = dto.RolId;
            usuario.Estado = dto.Estado;

            await _contexto.SaveChangesAsync();
            return true;
        }

        public async Task<bool> EliminarAsync(int id)
        {
            var usuario = await _contexto.Usuarios.FindAsync(id);
            if (usuario == null) return false;

            _contexto.Usuarios.Remove(usuario);
            await _contexto.SaveChangesAsync();
            return true;
        }
    }
}