using System;
using System.Collections.Generic;

namespace RestauranteApi.Models;

public partial class Contacto
{
    public int Id { get; set; }

    public int SucursalId { get; set; }

    public string Tipo { get; set; } = null!;

    public string Valor { get; set; } = null!;

    public virtual Sucursale Sucursal { get; set; } = null!;
}
