using System.ComponentModel.DataAnnotations;

namespace VidaBella.DTOs
{
    public class GuardarMesaDto
    {
        [Required]
        public int SucursalId { get; set; }

        [Required]
        [Range(1, 1000)]
        public int NumeroMesa { get; set; }

        [Required]
        [Range(1, 50)]
        public int Capacidad { get; set; }

        [StringLength(50)]
        public string? Ubicacion { get; set; }

        [StringLength(20)]
        public string Estado { get; set; } = "Libre";
    }
}
