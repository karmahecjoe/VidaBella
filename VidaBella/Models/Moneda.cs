using System;
using System.Collections.Generic;

namespace RestauranteApi.Models;

public partial class Moneda
{
    public int Id { get; set; }

    public string Codigo { get; set; } = null!;

    public string Nombre { get; set; } = null!;

    public string Simbolo { get; set; } = null!;

    public decimal TasaCambio { get; set; }

    public bool? UsaDecimales { get; set; }

    public virtual ICollection<Sucursale> Sucursales { get; set; } = new List<Sucursale>();
}
