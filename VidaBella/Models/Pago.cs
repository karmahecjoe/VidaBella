using System;
using System.Collections.Generic;

namespace RestauranteApi.Models;

public partial class Pago
{
    public int Id { get; set; }

    public int OrdenId { get; set; }

    public string MetodoPago { get; set; } = null!;

    public decimal Monto { get; set; }

    public decimal? Propina { get; set; }

    public decimal? Impuestos { get; set; }

    public DateTime? FechaPago { get; set; }

    public virtual Ordene Orden { get; set; } = null!;
}
