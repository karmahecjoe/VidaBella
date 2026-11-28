using System.ComponentModel.DataAnnotations;

namespace VidaBella.DTOs
{
    public class GuardarUsuarioDto
    {
        [Required(ErrorMessage = "El nombre es obligatorio.")]
        [StringLength(100)]
        public string Nombre { get; set; } = string.Empty;

        [Required(ErrorMessage = "El email es obligatorio.")]
        [EmailAddress]
        [StringLength(150)]
        public string Email { get; set; } = string.Empty;

        [Required(ErrorMessage = "La contraseña es obligatoria.")]
        [StringLength(255, MinimumLength = 6)]
        public string Password { get; set; } = string.Empty;

        [StringLength(20)]
        public string? Telefono { get; set; }

        [Required(ErrorMessage = "Debe asignar un rol.")]
        public int RolId { get; set; }

        public string Estado { get; set; } = "Activo";
    }
}
