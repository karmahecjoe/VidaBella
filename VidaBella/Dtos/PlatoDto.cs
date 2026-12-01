namespace VidaBella.DTOs
{
    public record PlatoDto(
        int Id,
        string Nombre,
        string Descripcion,
        decimal PrecioBaseUsd,
        bool? Disponible,
        bool? EsVegetariano,
        bool? TieneAlergenos,
        int CategoriaId
    );
}