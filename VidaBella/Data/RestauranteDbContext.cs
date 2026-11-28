using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;
using RestauranteApi.Models;

namespace RestauranteApi.Data;

public partial class RestauranteDbContext : DbContext
{
    public RestauranteDbContext(DbContextOptions<RestauranteDbContext> options)
        : base(options)
    {
    }

    public virtual DbSet<Categoria> Categorias { get; set; }

    public virtual DbSet<Contacto> Contactos { get; set; }

    public virtual DbSet<DetalleOrden> DetalleOrdens { get; set; }

    public virtual DbSet<EstadosReserva> EstadosReservas { get; set; }

    public virtual DbSet<Faq> Faqs { get; set; }

    public virtual DbSet<FaqsTraduccione> FaqsTraducciones { get; set; }

    public virtual DbSet<Ingrediente> Ingredientes { get; set; }

    public virtual DbSet<Localizacione> Localizaciones { get; set; }

    public virtual DbSet<Mesa> Mesas { get; set; }

    public virtual DbSet<Moneda> Monedas { get; set; }

    public virtual DbSet<Ordene> Ordenes { get; set; }

    public virtual DbSet<Pago> Pagos { get; set; }

    public virtual DbSet<Plato> Platos { get; set; }

    public virtual DbSet<PlatosTraduccione> PlatosTraducciones { get; set; }

    public virtual DbSet<Proveedore> Proveedores { get; set; }

    public virtual DbSet<Receta> Recetas { get; set; }

    public virtual DbSet<Reserva> Reservas { get; set; }

    public virtual DbSet<Role> Roles { get; set; }

    public virtual DbSet<Sucursale> Sucursales { get; set; }

    public virtual DbSet<Turno> Turnos { get; set; }

    public virtual DbSet<Usuario> Usuarios { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Categoria>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Categori__3214EC07D8BB1C82");

            entity.Property(e => e.EsEstrella).HasDefaultValue(false);
        });

        modelBuilder.Entity<Contacto>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Contacto__3214EC07A68C900F");

            entity.Property(e => e.Tipo).HasMaxLength(50);
            entity.Property(e => e.Valor).HasMaxLength(150);

            entity.HasOne(d => d.Sucursal).WithMany(p => p.Contactos)
                .HasForeignKey(d => d.SucursalId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Contactos__Sucur__04E4BC85");
        });

        modelBuilder.Entity<DetalleOrden>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__DetalleO__3214EC07EABCCC8B");

            entity.ToTable("DetalleOrden");

            entity.Property(e => e.Notas).HasMaxLength(255);
            entity.Property(e => e.PrecioUnitarioHistorico).HasColumnType("decimal(10, 2)");

            entity.HasOne(d => d.Orden).WithMany(p => p.DetalleOrdens)
                .HasForeignKey(d => d.OrdenId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__DetalleOr__Orden__6D0D32F4");

            entity.HasOne(d => d.Plato).WithMany(p => p.DetalleOrdens)
                .HasForeignKey(d => d.PlatoId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__DetalleOr__Plato__6E01572D");
        });

        modelBuilder.Entity<EstadosReserva>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__EstadosR__3214EC07155E6FF8");

            entity.ToTable("EstadosReserva");

            entity.Property(e => e.Nombre).HasMaxLength(50);
        });

        modelBuilder.Entity<Faq>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Faqs__3214EC07F6405CF6");

            entity.Property(e => e.Categoria).HasMaxLength(50);
        });

        modelBuilder.Entity<FaqsTraduccione>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__FaqsTrad__3214EC07D8E7CB0B");

            entity.HasIndex(e => new { e.FaqId, e.CodigoIdioma }, "UQ_Faq_Idioma").IsUnique();

            entity.Property(e => e.CodigoIdioma)
                .HasMaxLength(5)
                .IsUnicode(false);
            entity.Property(e => e.Pregunta).HasMaxLength(255);

            entity.HasOne(d => d.Faq).WithMany(p => p.FaqsTraducciones)
                .HasForeignKey(d => d.FaqId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__FaqsTradu__FaqId__02084FDA");
        });

        modelBuilder.Entity<Ingrediente>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Ingredie__3214EC07195ED536");

            entity.Property(e => e.AlertaMinimo).HasColumnType("decimal(10, 2)");
            entity.Property(e => e.CantidadStock).HasColumnType("decimal(10, 2)");
            entity.Property(e => e.Nombre).HasMaxLength(100);
            entity.Property(e => e.UnidadMedida).HasMaxLength(20);

            entity.HasOne(d => d.Proveedor).WithMany(p => p.Ingredientes)
                .HasForeignKey(d => d.ProveedorId)
                .HasConstraintName("FK__Ingredien__Prove__5070F446");
        });

        modelBuilder.Entity<Localizacione>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Localiza__3214EC078176D339");

            entity.Property(e => e.Direccion).HasMaxLength(255);
            entity.Property(e => e.Latitud).HasColumnType("decimal(10, 8)");
            entity.Property(e => e.Longitud).HasColumnType("decimal(11, 8)");
        });

        modelBuilder.Entity<Mesa>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Mesas__3214EC07AA6545C8");

            entity.Property(e => e.Estado)
                .HasMaxLength(20)
                .HasDefaultValue("Libre");
            entity.Property(e => e.Ubicacion).HasMaxLength(50);

            entity.HasOne(d => d.Sucursal).WithMany(p => p.Mesas)
                .HasForeignKey(d => d.SucursalId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Mesas__SucursalI__619B8048");
        });

        modelBuilder.Entity<Moneda>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Monedas__3214EC075800665F");

            entity.HasIndex(e => e.Codigo, "UQ__Monedas__06370DAC0AF3F671").IsUnique();

            entity.Property(e => e.Codigo)
                .HasMaxLength(3)
                .IsUnicode(false);
            entity.Property(e => e.Nombre).HasMaxLength(50);
            entity.Property(e => e.Simbolo).HasMaxLength(5);
            entity.Property(e => e.TasaCambio).HasColumnType("decimal(10, 4)");
            entity.Property(e => e.UsaDecimales).HasDefaultValue(true);
        });

        modelBuilder.Entity<Ordene>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Ordenes__3214EC077CC8A6A7");

            entity.Property(e => e.Estado)
                .HasMaxLength(20)
                .HasDefaultValue("Abierta");
            entity.Property(e => e.FechaHora)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime");
            entity.Property(e => e.Total)
                .HasDefaultValue(0m)
                .HasColumnType("decimal(10, 2)");

            entity.HasOne(d => d.Cliente).WithMany(p => p.OrdeneClientes)
                .HasForeignKey(d => d.ClienteId)
                .HasConstraintName("FK__Ordenes__Cliente__6A30C649");

            entity.HasOne(d => d.Mesa).WithMany(p => p.Ordenes)
                .HasForeignKey(d => d.MesaId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Ordenes__MesaId__68487DD7");

            entity.HasOne(d => d.Mesero).WithMany(p => p.OrdeneMeseros)
                .HasForeignKey(d => d.MeseroId)
                .HasConstraintName("FK__Ordenes__MeseroI__693CA210");

            entity.HasOne(d => d.Sucursal).WithMany(p => p.Ordenes)
                .HasForeignKey(d => d.SucursalId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Ordenes__Sucursa__6754599E");
        });

        modelBuilder.Entity<Pago>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Pagos__3214EC075F9AD5FD");

            entity.Property(e => e.FechaPago)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime");
            entity.Property(e => e.Impuestos)
                .HasDefaultValue(0m)
                .HasColumnType("decimal(10, 2)");
            entity.Property(e => e.MetodoPago).HasMaxLength(50);
            entity.Property(e => e.Monto).HasColumnType("decimal(10, 2)");
            entity.Property(e => e.Propina)
                .HasDefaultValue(0m)
                .HasColumnType("decimal(10, 2)");

            entity.HasOne(d => d.Orden).WithMany(p => p.Pagos)
                .HasForeignKey(d => d.OrdenId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Pagos__OrdenId__7C4F7684");
        });

        modelBuilder.Entity<Plato>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Platos__3214EC07DD24172F");

            entity.Property(e => e.Disponible).HasDefaultValue(true);
            entity.Property(e => e.EsVegetariano).HasDefaultValue(false);
            entity.Property(e => e.ImagenUrl).HasMaxLength(255);
            entity.Property(e => e.PrecioBaseUsd).HasColumnType("decimal(10, 2)");
            entity.Property(e => e.TieneAlergenos).HasDefaultValue(false);

            entity.HasOne(d => d.Categoria).WithMany(p => p.Platos)
                .HasForeignKey(d => d.CategoriaId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Platos__Categori__47DBAE45");
        });

        modelBuilder.Entity<PlatosTraduccione>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__PlatosTr__3214EC0701504AD2");

            entity.HasIndex(e => new { e.PlatoId, e.CodigoIdioma }, "UQ_Plato_Idioma").IsUnique();

            entity.Property(e => e.CodigoIdioma)
                .HasMaxLength(5)
                .IsUnicode(false);
            entity.Property(e => e.Descripcion).HasMaxLength(300);
            entity.Property(e => e.Nombre).HasMaxLength(100);

            entity.HasOne(d => d.Plato).WithMany(p => p.PlatosTraducciones)
                .HasForeignKey(d => d.PlatoId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__PlatosTra__Plato__4BAC3F29");
        });

        modelBuilder.Entity<Proveedore>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Proveedo__3214EC075DB4D316");

            entity.Property(e => e.Contacto).HasMaxLength(100);
            entity.Property(e => e.Nombre).HasMaxLength(100);
            entity.Property(e => e.Telefono).HasMaxLength(20);
        });

        modelBuilder.Entity<Receta>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Recetas__3214EC07787561C0");

            entity.Property(e => e.CantidadRequerida).HasColumnType("decimal(10, 2)");

            entity.HasOne(d => d.Ingrediente).WithMany(p => p.Receta)
                .HasForeignKey(d => d.IngredienteId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Recetas__Ingredi__5441852A");

            entity.HasOne(d => d.Plato).WithMany(p => p.Receta)
                .HasForeignKey(d => d.PlatoId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Recetas__PlatoId__534D60F1");
        });

        modelBuilder.Entity<Reserva>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Reservas__3214EC070C588736");

            entity.Property(e => e.Alergias).HasMaxLength(255);
            entity.Property(e => e.CodigoVestimenta).HasMaxLength(50);
            entity.Property(e => e.FechaHoraReserva).HasColumnType("datetime");
            entity.Property(e => e.MontoDeposito)
                .HasDefaultValue(0m)
                .HasColumnType("decimal(10, 2)");
            entity.Property(e => e.TipoComida).HasMaxLength(50);

            entity.HasOne(d => d.EstadoReserva).WithMany(p => p.Reservas)
                .HasForeignKey(d => d.EstadoReservaId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Reservas__Estado__76969D2E");

            entity.HasOne(d => d.Mesa).WithMany(p => p.Reservas)
                .HasForeignKey(d => d.MesaId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Reservas__MesaId__75A278F5");

            entity.HasOne(d => d.Sucursal).WithMany(p => p.Reservas)
                .HasForeignKey(d => d.SucursalId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Reservas__Sucurs__73BA3083");

            entity.HasOne(d => d.Usuario).WithMany(p => p.Reservas)
                .HasForeignKey(d => d.UsuarioId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Reservas__Usuari__74AE54BC");
        });

        modelBuilder.Entity<Role>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Roles__3214EC07473B3BF1");

            entity.Property(e => e.Nombre).HasMaxLength(50);
        });

        modelBuilder.Entity<Sucursale>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Sucursal__3214EC0768E0E45E");

            entity.Property(e => e.Nombre).HasMaxLength(100);

            entity.HasOne(d => d.Localizacion).WithMany(p => p.Sucursales)
                .HasForeignKey(d => d.LocalizacionId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Sucursale__Local__5CD6CB2B");

            entity.HasOne(d => d.Moneda).WithMany(p => p.Sucursales)
                .HasForeignKey(d => d.MonedaId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Sucursale__Moned__5DCAEF64");
        });

        modelBuilder.Entity<Turno>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Turnos__3214EC0706EFA8DD");

            entity.Property(e => e.EstadoTurno)
                .HasMaxLength(20)
                .HasDefaultValue("Programado");

            entity.HasOne(d => d.Usuario).WithMany(p => p.Turnos)
                .HasForeignKey(d => d.UsuarioId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Turnos__UsuarioI__3F466844");
        });

        modelBuilder.Entity<Usuario>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Usuarios__3214EC07C6443EBC");

            entity.HasIndex(e => e.Email, "UQ__Usuarios__A9D1053485B5C1D8").IsUnique();

            entity.Property(e => e.Email).HasMaxLength(150);
            entity.Property(e => e.Estado)
                .HasMaxLength(20)
                .HasDefaultValue("Activo");
            entity.Property(e => e.Nombre).HasMaxLength(100);
            entity.Property(e => e.PasswordHash).HasMaxLength(255);
            entity.Property(e => e.Telefono).HasMaxLength(20);

            entity.HasOne(d => d.Rol).WithMany(p => p.Usuarios)
                .HasForeignKey(d => d.RolId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK__Usuarios__RolId__3B75D760");
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
