using VidaBella.DTOs;

namespace VidaBella.Services
{
    public interface IPlatoService
    {
        Task<IReadOnlyList<PlatoDto>> ObtenerTodosAsync();
        Task<PlatoDto?> ObtenerPorIdAsync(int id);
        Task<PlatoDto> CrearAsync(GuardarPlatoDto dto);
        Task<bool> ActualizarAsync(int id, GuardarPlatoDto dto);
        Task<bool> EliminarAsync(int id);
    }
}