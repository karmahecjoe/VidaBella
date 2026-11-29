namespace VidaBella.DTOs
{
    public record ReservaDto(
        int Id,
        int SucursalId,
        string NombreCliente,
        int MesaId,
        DateTime FechaHoraReserva,
        int CantidadComensales,
        string EstadoReserva
    );
}