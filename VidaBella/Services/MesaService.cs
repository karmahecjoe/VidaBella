using Microsoft.EntityFrameworkCore;
using VidaBella.Data;
using VidaBella.DTOs;
using VidaBella.Models;

namespace VidaBella.Services
{
    public class MesaService : IMesaService
    {
        private readonly RestauranteDbContext _contexto;

        public MesaService(RestauranteDbContext contexto)
        {
            _contexto = contexto;
        }

        public async Task<IReadOnlyList<MesaDto>> ObtenerTodasAsync()
        {
            return await _contexto.Mesas
                .AsNoTracking()
                .Select(m => new MesaDto(m.Id, m.SucursalId, m.NumeroMesa, m.Capacidad, m.Ubicacion, m.Estado))
                .ToListAsync();
        }

        public async Task<MesaDto> CrearAsync(GuardarMesaDto dto)
        {
            // Validar regla de negocio: No duplicar número de mesa en la misma sucursal
            var existeMesa = await _contexto.Mesas.AnyAsync(m => m.SucursalId == dto.SucursalId && m.NumeroMesa == dto.NumeroMesa);
            if (existeMesa)
            {
                throw new InvalidOperationException($"La mesa número {dto.NumeroMesa} ya existe en esta sucursal.");
            }

            var nuevaMesa = new Mesa
            {
                SucursalId = dto.SucursalId,
                NumeroMesa = dto.NumeroMesa,
                Capacidad = dto.Capacidad,
                Ubicacion = dto.Ubicacion,
                Estado = dto.Estado
            };

            _contexto.Mesas.Add(nuevaMesa);
            await _contexto.SaveChangesAsync();

            return new MesaDto(nuevaMesa.Id, nuevaMesa.SucursalId, nuevaMesa.NumeroMesa, nuevaMesa.Capacidad, nuevaMesa.Ubicacion, nuevaMesa.Estado);
        }

        public async Task<bool> EliminarAsync(int id)
        {
            var mesa = await _contexto.Mesas.FindAsync(id);
            if (mesa == null) return false;

            // Regla de negocio: No eliminar mesa si tiene órdenes activas
            var tieneOrdenes = await _contexto.Ordenes.AnyAsync(o => o.MesaId == id && o.Estado != "Pagada");
            if (tieneOrdenes)
            {
                throw new InvalidOperationException("No se puede eliminar la mesa porque tiene órdenes activas.");
            }

            _contexto.Mesas.Remove(mesa);
            await _contexto.SaveChangesAsync();
            return true;
        }
        public async Task<bool> ActualizarEstadoAsync(int id, string nuevoEstado)
        {
            var mesa = await _contexto.Mesas.FindAsync(id);
            if (mesa == null) return false;

            mesa.Estado = nuevoEstado;
            await _contexto.SaveChangesAsync();
            return true;
        }
    }
}

