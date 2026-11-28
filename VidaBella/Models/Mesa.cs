using System;
using System.Collections.Generic;

namespace RestauranteApi.Models;

public partial class Mesa
{
    public int Id { get; set; }

    public int SucursalId { get; set; }

    public int NumeroMesa { get; set; }

    public int Capacidad { get; set; }

    public string? Ubicacion { get; set; }

    public string? Estado { get; set; }

    public virtual ICollection<Ordene> Ordenes { get; set; } = new List<Ordene>();

    public virtual ICollection<Reserva> Reservas { get; set; } = new List<Reserva>();

    public virtual Sucursale Sucursal { get; set; } = null!;
}
