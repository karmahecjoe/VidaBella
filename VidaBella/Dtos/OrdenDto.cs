namespace VidaBella.DTOs
{
    public record OrdenDto(
        int Id,
        int MesaId,
        string? Estado,
        DateTime? FechaHora,
        decimal? Total
    );
}
