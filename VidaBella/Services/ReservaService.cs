using Microsoft.EntityFrameworkCore;
using VidaBella.Data;
using VidaBella.DTOs;
using VidaBella.Models;

namespace VidaBella.Services
{
    public class ReservaService : IReservaService
    {
        private readonly RestauranteDbContext _contexto;

        public ReservaService(RestauranteDbContext contexto)
        {
            _contexto = contexto;
        }

        public async Task<IReadOnlyList<ReservaDto>> ObtenerTodasAsync()
        {
            var reservas = await _contexto.Reservas
                .AsNoTracking()
                .Include(r => r.Usuario)
                .Include(r => r.EstadoReserva)
                .ToListAsync();

            return reservas.Select(r => new ReservaDto(
                r.Id,
                r.SucursalId,
                r.Usuario.Nombre,
                r.MesaId,
                r.FechaHoraReserva,
                r.CantidadComensales,
                r.EstadoReserva.Nombre
            )).ToList();
        }

        public async Task<ReservaDto> CrearAsync(GuardarReservaDto dto)
        {
            // 1. Validar que la mesa no esté reservada a la misma hora (Regla de Negocio 409)
            var choqueReserva = await _contexto.Reservas.AnyAsync(r =>
                r.MesaId == dto.MesaId &&
                r.FechaHoraReserva == dto.FechaHoraReserva &&
                r.EstadoReservaId != 3); // 3 = Cancelada (asumiendo tu seed data)

            if (choqueReserva)
            {
                throw new InvalidOperationException("La mesa ya está reservada para esa fecha y hora.");
            }

            // EstadoReservaId = 1 (Pendiente)
            var nuevaReserva = new Reserva
            {
                SucursalId = dto.SucursalId,
                UsuarioId = dto.UsuarioId,
                MesaId = dto.MesaId,
                FechaHoraReserva = dto.FechaHoraReserva,
                CantidadComensales = dto.CantidadComensales,
                TipoComida = dto.TipoComida,
                Alergias = dto.Alergias,
                CodigoVestimenta = dto.CodigoVestimenta,
                EstadoReservaId = 1
            };

            _contexto.Reservas.Add(nuevaReserva);
            await _contexto.SaveChangesAsync();

            return new ReservaDto(
                nuevaReserva.Id,
                nuevaReserva.SucursalId,
                "Cliente", // Se puede mejorar uniendo con la tabla Usuarios
                nuevaReserva.MesaId,
                nuevaReserva.FechaHoraReserva,
                nuevaReserva.CantidadComensales,
                "Pendiente"
            );
        }

        public async Task<bool> CancelarAsync(int id)
        {
            var reserva = await _contexto.Reservas.FindAsync(id);
            if (reserva == null) return false;

            reserva.EstadoReservaId = 3; // 3 = Cancelada
            await _contexto.SaveChangesAsync();
            return true;
        }
    }
}
