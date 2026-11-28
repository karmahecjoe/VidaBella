using System;
using System.Collections.Generic;

namespace RestauranteApi.Models;

public partial class Sucursale
{
    public int Id { get; set; }

    public string Nombre { get; set; } = null!;

    public int LocalizacionId { get; set; }

    public int MonedaId { get; set; }

    public virtual ICollection<Contacto> Contactos { get; set; } = new List<Contacto>();

    public virtual Localizacione Localizacion { get; set; } = null!;

    public virtual ICollection<Mesa> Mesas { get; set; } = new List<Mesa>();

    public virtual Moneda Moneda { get; set; } = null!;

    public virtual ICollection<Ordene> Ordenes { get; set; } = new List<Ordene>();

    public virtual ICollection<Reserva> Reservas { get; set; } = new List<Reserva>();
}
