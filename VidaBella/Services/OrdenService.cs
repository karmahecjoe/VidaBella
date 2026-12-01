using Microsoft.EntityFrameworkCore;
using VidaBella.Data;
using VidaBella.DTOs;
using VidaBella.Models;

namespace VidaBella.Services
{
    public class OrdenService : IOrdenService
    {
        private readonly RestauranteDbContext _contexto;

        public OrdenService(RestauranteDbContext contexto)
        {
            _contexto = contexto;
        }

        public async Task<OrdenDto> CrearAsync(GuardarOrdenDto dto)
        {
            decimal totalOrden = 0;
            var nuevaOrden = new Ordene
            {
                SucursalId = dto.SucursalId,
                MesaId = dto.MesaId,
                MeseroId = dto.MeseroId,
                ClienteId = dto.ClienteId,
                Estado = "Abierta",
                FechaHora = DateTime.Now
            };

            _contexto.Ordenes.Add(nuevaOrden);

            foreach (var item in dto.Detalles)
            {
                var plato = await _contexto.Platos.FindAsync(item.PlatoId);
                if (plato == null) throw new ArgumentException($"El plato con ID {item.PlatoId} no existe.");
                if (plato.Disponible != true) throw new InvalidOperationException($"El plato '{item.PlatoId}' no está disponible.");

                var detalle = new DetalleOrden
                {
                    Orden = nuevaOrden,
                    PlatoId = item.PlatoId,
                    Cantidad = item.Cantidad,
                    PrecioUnitarioHistorico = plato.PrecioBaseUsd,
                    Notas = item.Notas
                };

                totalOrden += (item.Cantidad * plato.PrecioBaseUsd);
                _contexto.DetalleOrdens.Add(detalle);
            }

            nuevaOrden.Total = totalOrden;
            await _contexto.SaveChangesAsync();

            return new OrdenDto(nuevaOrden.Id, nuevaOrden.MesaId, nuevaOrden.Estado, nuevaOrden.FechaHora?? DateTime.Now, nuevaOrden.Total?? 0);
        }

        public async Task<bool> CambiarEstadoAsync(int id, string nuevoEstado)
        {
            var orden = await _contexto.Ordenes.FindAsync(id);
            if (orden == null) return false;

            orden.Estado = nuevoEstado;
            await _contexto.SaveChangesAsync();
            return true;
        }

        public async Task<IReadOnlyList<OrdenDto>> ObtenerTodasAsync()
        {
            return await _contexto.Ordenes
                .AsNoTracking()
                .OrderByDescending(o => o.FechaHora)
                .Select(o => new OrdenDto(o.Id, o.MesaId, o.Estado, o.FechaHora, o.Total))
                .ToListAsync();
        }
    }
}
