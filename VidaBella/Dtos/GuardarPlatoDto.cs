//Issac Cisneros 8-135-1980
//Gian Saravia 8-1033-2310
//Hector Garcia 4-830-1255
//Luis Miranda 8-994-1524
using System.ComponentModel.DataAnnotations;

namespace VidaBella.DTOs
{
    public class GuardarPlatoDto
    {
        [Required(ErrorMessage = "El nombre del plato es obligatorio.")]
        [StringLength(100)]
        public string Nombre { get; set; } = string.Empty;

        [StringLength(300)]
        public string? Descripcion { get; set; }

        [Required(ErrorMessage = "El precio es obligatorio.")]
        [Range(0.01, 9999.99, ErrorMessage = "El precio debe ser mayor a cero.")]
        public decimal PrecioBaseUsd { get; set; }

        [Required(ErrorMessage = "Debe indicar una categoría.")]
        public int CategoriaId { get; set; }

        public bool Disponible { get; set; } = true;
        public bool EsVegetariano { get; set; } = false;
        public bool TieneAlergenos { get; set; } = false;
    }
}