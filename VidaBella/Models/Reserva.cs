using System;
using System.Collections.Generic;

namespace RestauranteApi.Models;

public partial class Reserva
{
    public int Id { get; set; }

    public int SucursalId { get; set; }

    public int UsuarioId { get; set; }

    public int MesaId { get; set; }

    public int EstadoReservaId { get; set; }

    public DateTime FechaHoraReserva { get; set; }

    public int CantidadComensales { get; set; }

    public string? TipoComida { get; set; }

    public string? Alergias { get; set; }

    public string? CodigoVestimenta { get; set; }

    public decimal? MontoDeposito { get; set; }

    public virtual EstadosReserva EstadoReserva { get; set; } = null!;

    public virtual Mesa Mesa { get; set; } = null!;

    public virtual Sucursale Sucursal { get; set; } = null!;

    public virtual Usuario Usuario { get; set; } = null!;
}
