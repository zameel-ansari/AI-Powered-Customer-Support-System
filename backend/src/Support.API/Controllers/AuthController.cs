using Microsoft.AspNetCore.Mvc;
using Support.Application.Interfaces;
using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using System.Security.Claims;
using Support.Infrastructure.Identity;

namespace Support.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;
    private readonly UserManager<ApplicationUser> _userManager;

    public AuthController(IAuthService authService,UserManager<ApplicationUser> userManager)
    {
        _authService = authService;
        _userManager = userManager;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register(RegisterRequest request)
    {
        try
        {
            var token = await _authService.RegisterAsync(
                request.FullName,
                request.Email,
                request.Password);

            return Ok(new { Token = token });
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { Message = ex.Message });
        }
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginRequest request)
    {
        var token = await _authService.LoginAsync(
            request.Email,
            request.Password);

        if (token == null)
            return Unauthorized(new { Message = "Invalid email or password." });

        return Ok(new { Token = token });
    }

    [Authorize]
[HttpGet("user")]
public async Task<IActionResult> GetCurrentUser()
{
    var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);

    if (userId == null)
        return Unauthorized();

    var user = await _userManager.FindByIdAsync(userId);

    if (user == null || !user.IsActive)
        return Unauthorized();

    var roles = await _userManager.GetRolesAsync(user);

    return Ok(new
    {
        user.Id,
        user.FullName,
        user.Email,
        Roles = roles
    });
}
}

public record RegisterRequest(
    [Required] string FullName,
    [Required, EmailAddress] string Email,
    [Required, MinLength(8)] string Password);

public record LoginRequest(
    [Required, EmailAddress] string Email,
    [Required] string Password);