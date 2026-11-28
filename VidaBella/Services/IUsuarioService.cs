using VidaBella.DTOs;

namespace VidaBella.Services
{
    public interface IUsuarioService
    {
        Task<IReadOnlyList<UsuarioDto>> ObtenerTodosAsync();
        Task<UsuarioDto?> ObtenerPorIdAsync(int id);
        Task<UsuarioDto> CrearAsync(GuardarUsuarioDto dto);
        Task<bool> ActualizarAsync(int id, GuardarUsuarioDto dto);
        Task<bool> EliminarAsync(int id);
    }
}
