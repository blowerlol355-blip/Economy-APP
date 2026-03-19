using System;
using System.Text;
using System.Security.Claims;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using FairSplit.Api.Data;
using FairSplit.Api;
using BCrypt.Net;
using Microsoft.Extensions.Configuration;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;

namespace FairSplit.Api.Services;

public class AuthService
{
    private readonly FairSplitContext _ctx;
    private readonly IConfiguration _config;
    public AuthService(FairSplitContext ctx, IConfiguration config)
    {
        _ctx = ctx;
        _config = config;
    }

    private string GetKey()
    {
        var key = _config.GetSection("Jwt").GetValue<string>("Key");
        return string.IsNullOrEmpty(key) ? "ThisIsASecretKeyForJwtToken12345!" : key;
    }

    public string HashPassword(string password) => BCrypt.Net.BCrypt.HashPassword(password);

    public async Task<string> GenerateAccessToken(User user)
    {
        var key = Encoding.UTF8.GetBytes(GetKey());
        var tokenHandler = new JwtSecurityTokenHandler();
        var claims = new List<Claim>
        {
            new Claim(JwtRegisteredClaimNames.Sub, user.Id.ToString()),
            new Claim(ClaimTypes.Name, user.Name ?? string.Empty),
            new Claim(ClaimTypes.Email, user.Email ?? string.Empty),
            new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
        };

        var tokenDescriptor = new SecurityTokenDescriptor
        {
            Subject = new ClaimsIdentity(claims),
            Expires = DateTime.UtcNow.AddHours(1),
            SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
        };

        var token = tokenHandler.CreateToken(tokenDescriptor);
        return tokenHandler.WriteToken(token);
    }
}
