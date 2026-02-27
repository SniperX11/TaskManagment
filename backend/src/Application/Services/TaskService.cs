using TaskManagement.Application.DTOs;
using TaskManagement.Application.Interfaces;
using TaskManagement.Domain.Entities;

namespace TaskManagement.Application.Services;

public class TaskService : ITaskService
{
    private readonly ITaskRepository _taskRepository;
    private readonly ICacheService _cacheService;

    public TaskService(ITaskRepository taskRepository, ICacheService cacheService)
    {
        _taskRepository = taskRepository;
        _cacheService = cacheService;
    }

    public async Task<IEnumerable<TaskResponse>> GetByProjectAsync(Guid projectId)
    {
        var tasks = await _taskRepository.GetByProjectAsync(projectId);
        return tasks.Select(MapToResponse);
    }

    public async Task<IEnumerable<TaskResponse>> GetByAssigneeAsync(Guid assigneeId)
    {
        var tasks = await _taskRepository.GetByAssigneeAsync(assigneeId);
        return tasks.Select(MapToResponse);
    }

    public async Task<TaskResponse?> GetByIdAsync(Guid id)
    {
        var task = await _taskRepository.GetByIdAsync(id);
        return task == null ? null : MapToResponse(task);
    }

    public async Task<TaskResponse> CreateAsync(Guid projectId, CreateTaskRequest request, Guid creatorId)
    {
        var task = new TaskItem
        {
            Id = Guid.NewGuid(),
            ProjectId = projectId,
            Title = request.Title,
            Description = request.Description,
            AssigneeId = request.AssigneeId,
            Priority = request.Priority,
            DueDate = request.DueDate,
            Status = "todo",
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };

        await _taskRepository.AddAsync(task);
        await InvalidateProjectCache(projectId);
        var created = await _taskRepository.GetByIdAsync(task.Id);
        return MapToResponse(created!);
    }

    public async Task<TaskResponse?> UpdateAsync(Guid projectId, Guid taskId, UpdateTaskRequest request)
    {
        var task = await _taskRepository.GetByIdAsync(taskId);
        if (task == null) return null;

        task.Title = request.Title;
        task.Description = request.Description;
        task.AssigneeId = request.AssigneeId;
        task.Status = request.Status;
        task.Priority = request.Priority;
        task.DueDate = request.DueDate;
        task.UpdatedAt = DateTime.UtcNow;

        await _taskRepository.UpdateAsync(task);
        await InvalidateProjectCache(projectId);
        if (task.AssigneeId.HasValue)
            await _cacheService.RemoveAsync($"employee:{task.AssigneeId}:dashboard");

        return MapToResponse(task);
    }

    public async Task<TaskResponse?> UpdateStatusAsync(Guid taskId, string status)
    {
        var task = await _taskRepository.GetByIdAsync(taskId);
        if (task == null) return null;

        task.Status = status;
        task.UpdatedAt = DateTime.UtcNow;

        await _taskRepository.UpdateAsync(task);
        await InvalidateProjectCache(task.ProjectId);
        if (task.AssigneeId.HasValue)
            await _cacheService.RemoveAsync($"employee:{task.AssigneeId}:dashboard");

        return MapToResponse(task);
    }

    public async Task<bool> DeleteAsync(Guid taskId)
    {
        var task = await _taskRepository.GetByIdAsync(taskId);
        if (task == null) return false;
        await _taskRepository.DeleteAsync(task);
        await InvalidateProjectCache(task.ProjectId);
        return true;
    }

    private async Task InvalidateProjectCache(Guid projectId)
    {
        await _cacheService.RemoveAsync($"project:{projectId}:board");
    }

    private static TaskResponse MapToResponse(TaskItem t) =>
        new(t.Id, t.ProjectId, t.Project?.Name ?? string.Empty, t.AssigneeId,
            t.Assignee?.Name, t.Title, t.Description, t.Status, t.Priority,
            t.DueDate, t.CreatedAt, t.UpdatedAt);
}
