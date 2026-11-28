using System;
using System.Collections.Generic;

namespace RestauranteApi.Models;

public partial class Localizacione
{
    public int Id { get; set; }

    public string Direccion { get; set; } = null!;

    public decimal Latitud { get; set; }

    public decimal Longitud { get; set; }

    public virtual ICollection<Sucursale> Sucursales { get; set; } = new List<Sucursale>();
}
