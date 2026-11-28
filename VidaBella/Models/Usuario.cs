using System;
using System.Collections.Generic;

namespace RestauranteApi.Models;

public partial class Usuario
{
    public int Id { get; set; }

    public string Nombre { get; set; } = null!;

    public string Email { get; set; } = null!;

    public string PasswordHash { get; set; } = null!;

    public string? Telefono { get; set; }

    public int RolId { get; set; }

    public string? Estado { get; set; }

    public virtual ICollection<Ordene> OrdeneClientes { get; set; } = new List<Ordene>();

    public virtual ICollection<Ordene> OrdeneMeseros { get; set; } = new List<Ordene>();

    public virtual ICollection<Reserva> Reservas { get; set; } = new List<Reserva>();

    public virtual Role Rol { get; set; } = null!;

    public virtual ICollection<Turno> Turnos { get; set; } = new List<Turno>();
}
