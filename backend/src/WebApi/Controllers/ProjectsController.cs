using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TaskManagement.Application.DTOs;
using TaskManagement.Application.Services;

namespace TaskManagement.WebApi.Controllers;

[ApiController]
[Route("api/projects")]
[Authorize]
public class ProjectsController : ControllerBase
{
    private readonly IProjectService _projectService;

    public ProjectsController(IProjectService projectService)
    {
        _projectService = projectService;
    }

    private Guid? TryGetUserId() => Guid.TryParse(User.FindFirstValue("userId"), out var id) ? id : null;
    private string? TryGetUserRole() => User.FindFirstValue(ClaimTypes.Role);

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var userId = TryGetUserId();
        var role = TryGetUserRole();
        if (userId == null || role == null) return Unauthorized();
        var projects = await _projectService.GetAllAsync(userId.Value, role);
        return Ok(projects);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var project = await _projectService.GetByIdAsync(id);
        if (project == null) return NotFound();
        return Ok(project);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateProjectRequest request)
    {
        var userId = TryGetUserId();
        if (userId == null) return Unauthorized();
        var project = await _projectService.CreateAsync(request, userId.Value);
        return CreatedAtAction(nameof(GetById), new { id = project.Id }, project);
    }

    [HttpPut("{id}")]
    public async Task<IActionResult> Update(Guid id, [FromBody] UpdateProjectRequest request)
    {
        var userId = TryGetUserId();
        var role = TryGetUserRole();
        if (userId == null || role == null) return Unauthorized();
        try
        {
            var project = await _projectService.UpdateAsync(id, request, userId.Value, role);
            if (project == null) return NotFound();
            return Ok(project);
        }
        catch (UnauthorizedAccessException ex)
        {
            return Forbid(ex.Message);
        }
    }

    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var userId = TryGetUserId();
        var role = TryGetUserRole();
        if (userId == null || role == null) return Unauthorized();
        try
        {
            var result = await _projectService.DeleteAsync(id, userId.Value, role);
            if (!result) return NotFound();
            return NoContent();
        }
        catch (UnauthorizedAccessException ex)
        {
            return Forbid(ex.Message);
        }
    }
}
