using System.ComponentModel.DataAnnotations;

namespace VidaBella.DTOs
{
    public class GuardarReservaDto
    {
        [Required]
        public int SucursalId { get; set; }

        [Required]
        public int UsuarioId { get; set; } // El ID del cliente que reserva

        [Required]
        public int MesaId { get; set; }

        [Required]
        public DateTime FechaHoraReserva { get; set; }

        [Required]
        [Range(1, 20, ErrorMessage = "La cantidad de comensales debe ser entre 1 y 20.")]
        public int CantidadComensales { get; set; }

        [StringLength(50)]
        public string? TipoComida { get; set; }

        [StringLength(255)]
        public string? Alergias { get; set; }

        [StringLength(50)]
        public string? CodigoVestimenta { get; set; }
    }
}
