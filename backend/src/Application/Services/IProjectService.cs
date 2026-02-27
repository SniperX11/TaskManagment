using TaskManagement.Application.DTOs;

namespace TaskManagement.Application.Services;

public interface IProjectService
{
    Task<IEnumerable<ProjectResponse>> GetAllAsync(Guid userId, string role);
    Task<ProjectResponse?> GetByIdAsync(Guid id);
    Task<ProjectResponse> CreateAsync(CreateProjectRequest request, Guid ownerId);
    Task<ProjectResponse?> UpdateAsync(Guid id, UpdateProjectRequest request, Guid userId, string role);
    Task<bool> DeleteAsync(Guid id, Guid userId, string role);
}
