namespace VidaBella.DTOs
{
    public record ReporteSucursalDto(
        int SucursalId,
        string Sucursal,
        int CantidadOrdenes,
        decimal TotalVentas
    );
}