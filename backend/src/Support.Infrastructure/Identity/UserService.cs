using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Support.Application.Features.Users;
using Support.Application.Interfaces;

namespace Support.Infrastructure.Identity;

public class UserService : IUserService
{
    private static readonly string[] AllowedRoles =
    {
        "Admin",
        "SupportAgent"
    };

    private readonly UserManager<ApplicationUser> _userManager;
    private readonly RoleManager<IdentityRole<Guid>> _roleManager;

    public UserService(
        UserManager<ApplicationUser> userManager,
        RoleManager<IdentityRole<Guid>> roleManager)
    {
        _userManager = userManager;
        _roleManager = roleManager;
    }

    public async Task<IEnumerable<UserDto>> GetAllAsync()
    {
        var users = await _userManager.Users
            .OrderBy(u => u.FullName)
            .ToListAsync();

        var result = new List<UserDto>();

        foreach (var user in users)
            result.Add(await MapUserAsync(user));

        return result;
    }

    public async Task<UserDto?> GetByIdAsync(Guid id)
    {
        var user = await _userManager.FindByIdAsync(id.ToString());

        return user == null ? null : await MapUserAsync(user);
    }

    public async Task<UserDto> CreateAsync(CreateUserRequest request)
    {
        var role = await ValidateRoleAsync(request.Role);

        if (string.IsNullOrWhiteSpace(request.FullName))
            throw new InvalidOperationException("Full name is required.");

        if (string.IsNullOrWhiteSpace(request.Email))
            throw new InvalidOperationException("Email is required.");

        if (string.IsNullOrWhiteSpace(request.Password))
            throw new InvalidOperationException("Password is required.");

        if (await _userManager.FindByEmailAsync(request.Email) != null)
            throw new InvalidOperationException("Email is already registered.");

        var user = new ApplicationUser
        {
            UserName = request.Email.Trim(),
            Email = request.Email.Trim(),
            FullName = request.FullName.Trim(),
            IsActive = true,
            EmailConfirmed = true
        };

        var result = await _userManager.CreateAsync(user, request.Password);

        EnsureSucceeded(result);

        var roleResult = await _userManager.AddToRoleAsync(user, role);

        if (!roleResult.Succeeded)
        {
            await _userManager.DeleteAsync(user);
            EnsureSucceeded(roleResult);
        }

        return await MapUserAsync(user);
    }

    public async Task<UserDto> UpdateRoleAsync(Guid id, string role)
    {
        role = await ValidateRoleAsync(role);

        var user = await FindUserAsync(id);
        var currentRoles = await _userManager.GetRolesAsync(user);

        if (currentRoles.Contains("Admin") &&
            role != "Admin" &&
            await IsLastAdminAsync(user))
        {
            throw new InvalidOperationException(
                "Cannot remove the last administrator.");
        }

        if (!currentRoles.Contains(role))
        {
            var removeResult = await _userManager.RemoveFromRolesAsync(
                user, currentRoles);

            EnsureSucceeded(removeResult);

            var addResult = await _userManager.AddToRoleAsync(user, role);

            EnsureSucceeded(addResult);
        }

        return await MapUserAsync(user);
    }

    public async Task<UserDto> UpdateStatusAsync(Guid id, bool isActive)
    {
        var user = await FindUserAsync(id);

        if (!isActive)
        {
            var roles = await _userManager.GetRolesAsync(user);

            if (roles.Contains("Admin") && await IsLastAdminAsync(user))
            {
                throw new InvalidOperationException(
                    "Cannot deactivate the last administrator.");
            }
        }

        user.IsActive = isActive;

        var result = await _userManager.UpdateAsync(user);

        EnsureSucceeded(result);

        return await MapUserAsync(user);
    }

    private async Task<ApplicationUser> FindUserAsync(Guid id)
    {
        return await _userManager.FindByIdAsync(id.ToString())
            ?? throw new KeyNotFoundException("User not found.");
    }

    private async Task<UserDto> MapUserAsync(ApplicationUser user)
    {
        var roles = await _userManager.GetRolesAsync(user);

        return new UserDto(
            user.Id,
            user.FullName,
            user.Email ?? string.Empty,
            user.IsActive,
            roles
        );
    }

    private async Task<string> ValidateRoleAsync(string role)
    {
        var validRole = AllowedRoles.FirstOrDefault(
            r => r.Equals(role, StringComparison.OrdinalIgnoreCase));

        if (validRole == null ||
            !await _roleManager.RoleExistsAsync(validRole))
        {
            throw new InvalidOperationException("Invalid user role.");
        }

        return validRole;
    }

    private async Task<bool> IsLastAdminAsync(ApplicationUser user)
    {
        var admins = await _userManager.GetUsersInRoleAsync("Admin");

        return admins.Count(a => a.IsActive) <= 1 &&
               admins.Any(a => a.Id == user.Id);
    }

    private static void EnsureSucceeded(IdentityResult result)
    {
        if (!result.Succeeded)
        {
            throw new InvalidOperationException(
                string.Join(", ", result.Errors.Select(e => e.Description)));
        }
    }
}