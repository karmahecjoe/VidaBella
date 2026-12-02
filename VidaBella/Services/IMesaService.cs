using VidaBella.DTOs;

namespace VidaBella.Services
{
    public interface IMesaService
    {
        Task<IReadOnlyList<MesaDto>> ObtenerTodasAsync();
        Task<MesaDto> CrearAsync(GuardarMesaDto dto);
        Task<bool> EliminarAsync(int id);
        Task<bool> ActualizarEstadoAsync(int id, string nuevoEstado);
    }
}
