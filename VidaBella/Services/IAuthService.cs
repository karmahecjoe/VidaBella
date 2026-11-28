using VidaBella.DTOs;

namespace VidaBella.Services
{
    public interface IAuthService
    {
        Task<UsuarioDto?> LoginAsync(LoginDto dto);
    }
}
