using System;
using System.Collections.Generic;

namespace RestauranteApi.Models;

public partial class FaqsTraduccione
{
    public int Id { get; set; }

    public int FaqId { get; set; }

    public string CodigoIdioma { get; set; } = null!;

    public string Pregunta { get; set; } = null!;

    public string Respuesta { get; set; } = null!;

    public virtual Faq Faq { get; set; } = null!;
}
