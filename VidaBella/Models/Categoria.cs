using System;
using System.Collections.Generic;

namespace RestauranteApi.Models;

public partial class Categoria
{
    public int Id { get; set; }

    public bool? EsEstrella { get; set; }

    public virtual ICollection<Plato> Platos { get; set; } = new List<Plato>();
}
