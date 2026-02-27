using Moq;
using Xunit;
using FluentAssertions;
using TaskManagement.Application.DTOs;
using TaskManagement.Application.Interfaces;
using TaskManagement.Application.Services;
using TaskManagement.Domain.Entities;
using Microsoft.Extensions.Configuration;

namespace TaskManagement.Tests;

public class AuthServiceTests
{
    private readonly Mock<IUserRepository> _userRepoMock = new();
    private readonly Mock<IConfiguration> _configMock = new();

    private AuthService CreateService()
    {
        _configMock.Setup(c => c["Jwt:Key"]).Returns("TestSecretKeyThatIsAtLeast32CharactersLong");
        _configMock.Setup(c => c["Jwt:Issuer"]).Returns("TestIssuer");
        _configMock.Setup(c => c["Jwt:Audience"]).Returns("TestAudience");
        return new AuthService(_userRepoMock.Object, _configMock.Object);
    }

    [Fact]
    public async Task RegisterAsync_WithNewEmail_ReturnsAuthResponse()
    {
        _userRepoMock.Setup(r => r.GetByEmailAsync("test@test.com")).ReturnsAsync((User?)null);
        _userRepoMock.Setup(r => r.AddAsync(It.IsAny<User>())).Returns(Task.CompletedTask);

        var service = CreateService();
        var result = await service.RegisterAsync(new RegisterRequest("test@test.com", "password123", "Test User", "employee"));

        result.Should().NotBeNull();
        result.Email.Should().Be("test@test.com");
        result.Token.Should().NotBeEmpty();
    }

    [Fact]
    public async Task RegisterAsync_WithExistingEmail_ThrowsInvalidOperationException()
    {
        _userRepoMock.Setup(r => r.GetByEmailAsync("exists@test.com")).ReturnsAsync(new User
        {
            Id = Guid.NewGuid(),
            Email = "exists@test.com",
            Name = "Existing User",
            Role = "employee",
            PasswordHash = BCrypt.Net.BCrypt.HashPassword("somepassword")
        });

        var service = CreateService();
        await Assert.ThrowsAsync<InvalidOperationException>(() =>
            service.RegisterAsync(new RegisterRequest("exists@test.com", "password", "User", "employee")));
    }

    [Fact]
    public async Task LoginAsync_WithInvalidCredentials_ThrowsUnauthorizedAccessException()
    {
        _userRepoMock.Setup(r => r.GetByEmailAsync("bad@test.com")).ReturnsAsync((User?)null);

        var service = CreateService();
        await Assert.ThrowsAsync<UnauthorizedAccessException>(() =>
            service.LoginAsync(new LoginRequest("bad@test.com", "wrongpassword")));
    }
}
