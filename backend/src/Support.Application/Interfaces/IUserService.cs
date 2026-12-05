using Support.Application.Features.Users;

namespace Support.Application.Interfaces;

public interface IUserService
{
    Task<IEnumerable<UserDto>> GetAllAsync();
    Task<UserDto?> GetByIdAsync(Guid id);
    Task<UserDto> CreateAsync(CreateUserRequest request);
    Task<UserDto> UpdateRoleAsync(Guid id, string role);
    Task<UserDto> UpdateStatusAsync(Guid id, bool isActive);
}