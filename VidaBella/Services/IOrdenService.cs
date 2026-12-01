using VidaBella.DTOs;

namespace VidaBella.Services
{
    public interface IOrdenService
    {
        Task<OrdenDto> CrearAsync(GuardarOrdenDto dto);
        Task<bool> CambiarEstadoAsync(int id, string nuevoEstado);
        Task<IReadOnlyList<OrdenDto>> ObtenerTodasAsync();
    }
}
