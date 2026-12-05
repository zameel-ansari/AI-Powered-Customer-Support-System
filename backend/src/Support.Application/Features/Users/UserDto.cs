namespace Support.Application.Features.Users;

public record UserDto(
    Guid Id,
    string FullName,
    string Email,
    bool IsActive,
    IList<string> Roles
);

public record CreateUserRequest(
    string FullName,
    string Email,
    string Password,
    string Role
);

public record UpdateUserRoleRequest(string Role);

public record UpdateUserStatusRequest(bool IsActive);