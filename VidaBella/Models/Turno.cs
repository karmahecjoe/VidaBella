using System;
using System.Collections.Generic;

namespace VidaBella.Models;

public partial class Turno
{
    public int Id { get; set; }

    public int UsuarioId { get; set; }

    public DateOnly Fecha { get; set; }

    public TimeOnly HoraEntrada { get; set; }

    public TimeOnly HoraSalida { get; set; }

    public string? EstadoTurno { get; set; }

    public virtual Usuario Usuario { get; set; } = null!;
}
