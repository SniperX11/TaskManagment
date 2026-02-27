using TaskManagement.Application.DTOs;
using TaskManagement.Application.Interfaces;
using TaskManagement.Domain.Entities;

namespace TaskManagement.Application.Services;

public class ProjectService : IProjectService
{
    private readonly IProjectRepository _projectRepository;
    private readonly ICacheService _cacheService;

    public ProjectService(IProjectRepository projectRepository, ICacheService cacheService)
    {
        _projectRepository = projectRepository;
        _cacheService = cacheService;
    }

    public async Task<IEnumerable<ProjectResponse>> GetAllAsync(Guid userId, string role)
    {
        IEnumerable<Project> projects;
        if (role == "admin" || role == "manager")
            projects = await _projectRepository.GetAllAsync();
        else
            projects = await _projectRepository.GetByOwnerAsync(userId);

        return projects.Select(MapToResponse);
    }

    public async Task<ProjectResponse?> GetByIdAsync(Guid id)
    {
        var cached = await _cacheService.GetAsync<ProjectResponse>($"project:{id}:board");
        if (cached != null) return cached;

        var project = await _projectRepository.GetByIdAsync(id);
        if (project == null) return null;

        var response = MapToResponse(project);
        await _cacheService.SetAsync($"project:{id}:board", response, TimeSpan.FromMinutes(5));
        return response;
    }

    public async Task<ProjectResponse> CreateAsync(CreateProjectRequest request, Guid ownerId)
    {
        var project = new Project
        {
            Id = Guid.NewGuid(),
            Name = request.Name,
            Client = request.Client,
            Status = request.Status,
            StartDate = request.StartDate,
            EndDate = request.EndDate,
            OwnerId = ownerId
        };

        await _projectRepository.AddAsync(project);
        var created = await _projectRepository.GetByIdAsync(project.Id);
        return MapToResponse(created!);
    }

    public async Task<ProjectResponse?> UpdateAsync(Guid id, UpdateProjectRequest request, Guid userId, string role)
    {
        var project = await _projectRepository.GetByIdAsync(id);
        if (project == null) return null;
        if (role != "admin" && role != "manager" && project.OwnerId != userId)
            throw new UnauthorizedAccessException("Not authorized.");

        project.Name = request.Name;
        project.Client = request.Client;
        project.Status = request.Status;
        project.StartDate = request.StartDate;
        project.EndDate = request.EndDate;

        await _projectRepository.UpdateAsync(project);
        await _cacheService.RemoveAsync($"project:{id}:board");
        return MapToResponse(project);
    }

    public async Task<bool> DeleteAsync(Guid id, Guid userId, string role)
    {
        var project = await _projectRepository.GetByIdAsync(id);
        if (project == null) return false;
        if (role != "admin" && project.OwnerId != userId)
            throw new UnauthorizedAccessException("Not authorized.");

        await _projectRepository.DeleteAsync(project);
        await _cacheService.RemoveAsync($"project:{id}:board");
        return true;
    }

    private static ProjectResponse MapToResponse(Project p) =>
        new(p.Id, p.Name, p.Client, p.Status, p.StartDate, p.EndDate, p.OwnerId, p.Owner?.Name ?? string.Empty);
}
