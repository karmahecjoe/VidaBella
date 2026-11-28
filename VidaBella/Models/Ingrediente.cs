using System;
using System.Collections.Generic;

namespace RestauranteApi.Models;

public partial class Ingrediente
{
    public int Id { get; set; }

    public string Nombre { get; set; } = null!;

    public decimal CantidadStock { get; set; }

    public string UnidadMedida { get; set; } = null!;

    public decimal? AlertaMinimo { get; set; }

    public int? ProveedorId { get; set; }

    public virtual Proveedore? Proveedor { get; set; }

    public virtual ICollection<Receta> Receta { get; set; } = new List<Receta>();
}
