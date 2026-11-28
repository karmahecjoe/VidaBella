using System;
using System.Collections.Generic;

namespace RestauranteApi.Models;

public partial class Plato
{
    public int Id { get; set; }

    public int CategoriaId { get; set; }

    public decimal PrecioBaseUsd { get; set; }

    public string? ImagenUrl { get; set; }

    public bool? EsVegetariano { get; set; }

    public bool? TieneAlergenos { get; set; }

    public bool? Disponible { get; set; }

    public virtual Categoria Categoria { get; set; } = null!;

    public virtual ICollection<DetalleOrden> DetalleOrdens { get; set; } = new List<DetalleOrden>();

    public virtual ICollection<PlatosTraduccione> PlatosTraducciones { get; set; } = new List<PlatosTraduccione>();

    public virtual ICollection<Receta> Receta { get; set; } = new List<Receta>();
}
