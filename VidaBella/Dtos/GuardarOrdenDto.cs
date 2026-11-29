using System.ComponentModel.DataAnnotations;

namespace VidaBella.DTOs
{
    public class GuardarOrdenDto
    {
        [Required]
        public int SucursalId { get; set; }

        [Required]
        public int MesaId { get; set; }

        public int? MeseroId { get; set; }
        public int? ClienteId { get; set; }

        [Required]
        public List<DetalleOrdenDto> Detalles { get; set; } = new List<DetalleOrdenDto>();
    }

    public class DetalleOrdenDto
    {
        [Required]
        public int PlatoId { get; set; }

        [Required]
        [Range(1, 100)]
        public int Cantidad { get; set; }

        [StringLength(255)]
        public string? Notas { get; set; }
    }
}

