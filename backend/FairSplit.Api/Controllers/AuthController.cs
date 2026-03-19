using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using System.Security.Claims;
using FairSplit.Api.Data;
using FairSplit.Api.Services;
using FairSplit.Api;
using BCrypt.Net;

namespace FairSplit.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly FairSplitContext _ctx;
    private readonly AuthService _auth;
    public AuthController(FairSplitContext ctx, AuthService auth)
    {
        _ctx = ctx;
        _auth = auth;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterDto dto)
    {
        if (string.IsNullOrWhiteSpace(dto.Email) || string.IsNullOrWhiteSpace(dto.Password))
            return BadRequest(new { error = "Email and password are required" });

        if (await _ctx.Users.AnyAsync(u => u.Email == dto.Email))
            return BadRequest(new { error = "Email already in use" });

        var hash = _auth.HashPassword(dto.Password);
        var user = new User
        {
            Id = Guid.NewGuid(),
            Email = dto.Email,
            Name = dto.Name ?? dto.Email,
            PasswordHash = hash,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        _ctx.Users.Add(user);
        try {
            await _ctx.SaveChangesAsync();
        } catch (Exception ex) {
            return BadRequest(new { error = ex.InnerException?.Message ?? ex.Message });
        }

        var token = await _auth.GenerateAccessToken(user);
        var resp = new AuthResponse
        {
            Token = token,
            User = new UserDto { Id = user.Id, Email = user.Email, Name = user.Name, AvatarUrl = user.AvatarUrl }
        };
        return Ok(resp);
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginDto dto)
    {
        var user = await _ctx.Users.FirstOrDefaultAsync(u => u.Email == dto.Email);
        if (user == null) return Unauthorized(new { error = "Invalid credentials" });

        if (!BCrypt.Net.BCrypt.Verify(dto.Password, user.PasswordHash))
            return Unauthorized(new { error = "Invalid credentials" });

        var token = await _auth.GenerateAccessToken(user);
        return Ok(new {
            Token = token,
            User = new UserDto { Id = user.Id, Email = user.Email, Name = user.Name, AvatarUrl = user.AvatarUrl }
        });
    }

    [HttpGet("me")]
    [Authorize]
    public async Task<IActionResult> Me()
    {
        var userIdStr = User.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        if (userIdStr == null || !Guid.TryParse(userIdStr, out var userId))
            return Unauthorized();

        var user = await _ctx.Users.FindAsync(userId);
        if (user == null) return NotFound();

        return Ok(new UserDto { Id = user.Id, Email = user.Email, Name = user.Name, AvatarUrl = user.AvatarUrl });
    }
}

// DTOs
public class RegisterDto
{
    public string Email { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
    public string? Name { get; set; }
}

public class LoginDto
{
    public string Email { get; set; } = string.Empty;
    public string Password { get; set; } = string.Empty;
}

public class UserDto
{
    public Guid Id { get; set; }
    public string Email { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string? AvatarUrl { get; set; }
}

public class AuthResponse
{
    public string Token { get; set; } = string.Empty;
    public UserDto User { get; set; } = new UserDto();
}
