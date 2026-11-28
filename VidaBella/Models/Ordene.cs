using System;
using System.Collections.Generic;

namespace RestauranteApi.Models;

public partial class Ordene
{
    public int Id { get; set; }

    public int SucursalId { get; set; }

    public int MesaId { get; set; }

    public int? MeseroId { get; set; }

    public int? ClienteId { get; set; }

    public DateTime? FechaHora { get; set; }

    public string? Estado { get; set; }

    public decimal? Total { get; set; }

    public virtual Usuario? Cliente { get; set; }

    public virtual ICollection<DetalleOrden> DetalleOrdens { get; set; } = new List<DetalleOrden>();

    public virtual Mesa Mesa { get; set; } = null!;

    public virtual Usuario? Mesero { get; set; }

    public virtual ICollection<Pago> Pagos { get; set; } = new List<Pago>();

    public virtual Sucursale Sucursal { get; set; } = null!;
}
