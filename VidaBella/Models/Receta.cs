using System;
using System.Collections.Generic;

namespace RestauranteApi.Models;

public partial class Receta
{
    public int Id { get; set; }

    public int PlatoId { get; set; }

    public int IngredienteId { get; set; }

    public decimal CantidadRequerida { get; set; }

    public virtual Ingrediente Ingrediente { get; set; } = null!;

    public virtual Plato Plato { get; set; } = null!;
}
