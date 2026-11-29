using Microsoft.EntityFrameworkCore;
using VidaBella.Data;
using VidaBella.DTOs;
using VidaBella.Models;

namespace VidaBella.Services
{
    public class PlatoService : IPlatoService
    {
        private readonly RestauranteDbContext _contexto;

        public PlatoService(RestauranteDbContext contexto)
        {
            _contexto = contexto;
        }

        public async Task<IReadOnlyList<PlatoDto>> ObtenerTodosAsync()
        {
            return await _contexto.Platos
                .AsNoTracking()
                .Select(p => new PlatoDto(
                    p.Id,
                    // Buscamos la traducción en español, si no, devolvemos "Sin nombre"
                    p.PlatosTraducciones.Where(t => t.CodigoIdioma == "ES").Select(t => t.Nombre).FirstOrDefault() ?? "Sin nombre",
                    p.PlatosTraducciones.Where(t => t.CodigoIdioma == "ES").Select(t => t.Descripcion).FirstOrDefault() ?? "Sin descripción",
                    p.PrecioBaseUsd,
                    p.Disponible,
                    p.EsVegetariano,
                    p.TieneAlergenos,
                    p.CategoriaId
                ))
                .ToListAsync();
        }

        public async Task<PlatoDto?> ObtenerPorIdAsync(int id)
        {
            var p = await _contexto.Platos
                .AsNoTracking()
                .FirstOrDefaultAsync(x => x.Id == id);

            if (p == null) return null;

            var traduccion = await _contexto.PlatosTraducciones
                .FirstOrDefaultAsync(t => t.PlatoId == id && t.CodigoIdioma == "ES");

            return new PlatoDto(
                p.Id,
                traduccion?.Nombre ?? "Sin nombre",
                traduccion?.Descripcion ?? "Sin descripción",
                p.PrecioBaseUsd,
                p.Disponible,
                p.EsVegetariano,
                p.TieneAlergenos,
                p.CategoriaId
            );
        }

        public async Task<PlatoDto> CrearAsync(GuardarPlatoDto dto)
        {
            // 1. Validar que la categoría exista (Regla 400 Bad Request)
            var categoriaExiste = await _contexto.Categorias.AnyAsync(c => c.Id == dto.CategoriaId);
            if (!categoriaExiste)
            {
                throw new ArgumentException("La categoría especificada no existe.");
            }

            // 2. Crear el Plato en la tabla principal
            var nuevoPlato = new Plato
            {
                PrecioBaseUsd = dto.PrecioBaseUsd,
                CategoriaId = dto.CategoriaId,
                Disponible = dto.Disponible,
                EsVegetariano = dto.EsVegetariano,
                TieneAlergenos = dto.TieneAlergenos
            };

            _contexto.Platos.Add(nuevoPlato);
            await _contexto.SaveChangesAsync(); // Se guarda para generar el ID

            // 3. Crear la traducción (en este caso, forzamos "ES" para el nombre)
            var traduccion = new PlatosTraduccione
            {
                PlatoId = nuevoPlato.Id,
                CodigoIdioma = "ES",
                Nombre = dto.Nombre,
                Descripcion = dto.Descripcion
            };

            _contexto.PlatosTraducciones.Add(traduccion);
            await _contexto.SaveChangesAsync();

            return (await ObtenerPorIdAsync(nuevoPlato.Id))!;
        }

        public async Task<bool> ActualizarAsync(int id, GuardarPlatoDto dto)
        {
            var plato = await _contexto.Platos.FindAsync(id);
            if (plato == null) return false;

            var categoriaExiste = await _contexto.Categorias.AnyAsync(c => c.Id == dto.CategoriaId);
            if (!categoriaExiste)
            {
                throw new ArgumentException("La categoría especificada no existe.");
            }

            // Actualizar tabla Platos
            plato.PrecioBaseUsd = dto.PrecioBaseUsd;
            plato.CategoriaId = dto.CategoriaId;
            plato.Disponible = dto.Disponible;
            plato.EsVegetariano = dto.EsVegetariano;
            plato.TieneAlergenos = dto.TieneAlergenos;

            // Actualizar tabla Traducciones
            var traduccion = await _contexto.PlatosTraducciones
                .FirstOrDefaultAsync(t => t.PlatoId == id && t.CodigoIdioma == "ES");

            if (traduccion != null)
            {
                traduccion.Nombre = dto.Nombre;
                traduccion.Descripcion = dto.Descripcion;
            }

            await _contexto.SaveChangesAsync();
            return true;
        }

        public async Task<bool> EliminarAsync(int id)
        {
            var plato = await _contexto.Platos.FindAsync(id);
            if (plato == null) return false;

            // Regla de Negocio: No eliminar si está en una orden (409 Conflict)
            var tieneOrdenes = await _contexto.DetalleOrdens.AnyAsync(d => d.PlatoId == id);
            if (tieneOrdenes)
            {
                throw new InvalidOperationException("No se puede eliminar el plato porque tiene ventas registradas.");
            }

            _contexto.Platos.Remove(plato);
            await _contexto.SaveChangesAsync();
            return true;
        }
    }
}