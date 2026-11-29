using VidaBella.DTOs;

namespace VidaBella.Services
{
    public interface IReservaService
    {
        Task<IReadOnlyList<ReservaDto>> ObtenerTodasAsync();
        Task<ReservaDto> CrearAsync(GuardarReservaDto dto);
        Task<bool> CancelarAsync(int id);
    }
}
