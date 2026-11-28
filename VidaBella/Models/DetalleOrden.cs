using System;
using System.Collections.Generic;

namespace RestauranteApi.Models;

public partial class DetalleOrden
{
    public int Id { get; set; }

    public int OrdenId { get; set; }

    public int PlatoId { get; set; }

    public int Cantidad { get; set; }

    public decimal PrecioUnitarioHistorico { get; set; }

    public string? Notas { get; set; }

    public virtual Ordene Orden { get; set; } = null!;

    public virtual Plato Plato { get; set; } = null!;
}
