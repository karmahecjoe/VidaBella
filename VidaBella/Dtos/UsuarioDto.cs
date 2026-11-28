namespace VidaBella.DTOs
{
    public record UsuarioDto(
        int Id,
        string Nombre,
        string Email,
        string Rol,
        string Estado
    );
}