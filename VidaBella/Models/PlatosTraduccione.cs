using System;
using System.Collections.Generic;

namespace RestauranteApi.Models;

public partial class PlatosTraduccione
{
    public int Id { get; set; }

    public int PlatoId { get; set; }

    public string CodigoIdioma { get; set; } = null!;

    public string Nombre { get; set; } = null!;

    public string? Descripcion { get; set; }

    public virtual Plato Plato { get; set; } = null!;
}
