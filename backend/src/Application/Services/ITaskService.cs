using TaskManagement.Application.DTOs;

namespace TaskManagement.Application.Services;

public interface ITaskService
{
    Task<IEnumerable<TaskResponse>> GetByProjectAsync(Guid projectId);
    Task<IEnumerable<TaskResponse>> GetByAssigneeAsync(Guid assigneeId);
    Task<TaskResponse?> GetByIdAsync(Guid id);
    Task<TaskResponse> CreateAsync(Guid projectId, CreateTaskRequest request, Guid creatorId);
    Task<TaskResponse?> UpdateAsync(Guid projectId, Guid taskId, UpdateTaskRequest request);
    Task<TaskResponse?> UpdateStatusAsync(Guid taskId, string status);
    Task<bool> DeleteAsync(Guid taskId);
}
