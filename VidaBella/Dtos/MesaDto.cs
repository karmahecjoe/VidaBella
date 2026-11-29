namespace VidaBella.DTOs
{
    public record MesaDto(
        int Id,
        int SucursalId,
        int NumeroMesa,
        int Capacidad,
        string? Ubicacion,
        string Estado
    );
}

