namespace TaskManagement.Application.DTOs;

public record RegisterRequest(string Email, string Password, string Name, string Role);
public record LoginRequest(string Email, string Password);
public record AuthResponse(string Token, string Email, string Name, string Role, Guid UserId);
