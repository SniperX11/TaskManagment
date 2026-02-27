using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TaskManagement.Application.DTOs;
using TaskManagement.Application.Services;

namespace TaskManagement.WebApi.Controllers;

[ApiController]
[Authorize]
public class TasksController : ControllerBase
{
    private readonly ITaskService _taskService;

    public TasksController(ITaskService taskService)
    {
        _taskService = taskService;
    }

    private Guid? TryGetUserId() => Guid.TryParse(User.FindFirstValue("userId"), out var id) ? id : null;

    [HttpGet("api/dashboard/my-tasks")]
    public async Task<IActionResult> GetMyTasks()
    {
        var userId = TryGetUserId();
        if (userId == null) return Unauthorized();
        var tasks = await _taskService.GetByAssigneeAsync(userId.Value);
        return Ok(tasks);
    }

    [HttpGet("api/projects/{projectId}/tasks")]
    public async Task<IActionResult> GetByProject(Guid projectId)
    {
        var tasks = await _taskService.GetByProjectAsync(projectId);
        return Ok(tasks);
    }

    [HttpPost("api/projects/{projectId}/tasks")]
    public async Task<IActionResult> Create(Guid projectId, [FromBody] CreateTaskRequest request)
    {
        var userId = TryGetUserId();
        if (userId == null) return Unauthorized();
        var task = await _taskService.CreateAsync(projectId, request, userId.Value);
        return CreatedAtAction(nameof(GetByProject), new { projectId }, task);
    }

    [HttpPatch("api/projects/{projectId}/tasks/{taskId}")]
    public async Task<IActionResult> Update(Guid projectId, Guid taskId, [FromBody] UpdateTaskRequest request)
    {
        var task = await _taskService.UpdateAsync(projectId, taskId, request);
        if (task == null) return NotFound();
        return Ok(task);
    }

    [HttpPatch("api/tasks/{id}/status")]
    public async Task<IActionResult> UpdateStatus(Guid id, [FromBody] UpdateTaskStatusRequest request)
    {
        var task = await _taskService.UpdateStatusAsync(id, request.Status);
        if (task == null) return NotFound();
        return Ok(task);
    }
}
