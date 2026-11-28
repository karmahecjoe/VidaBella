using System;
using System.Collections.Generic;

namespace RestauranteApi.Models;

public partial class Faq
{
    public int Id { get; set; }

    public string Categoria { get; set; } = null!;

    public virtual ICollection<FaqsTraduccione> FaqsTraducciones { get; set; } = new List<FaqsTraduccione>();
}
