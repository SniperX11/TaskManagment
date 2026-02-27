using TaskManagement.Application.DTOs;
using TaskManagement.Application.Interfaces;

namespace TaskManagement.Application.Services;

public class DashboardService : IDashboardService
{
    private readonly IUserRepository _userRepository;
    private readonly ITaskRepository _taskRepository;
    private readonly ICacheService _cacheService;

    public DashboardService(IUserRepository userRepository, ITaskRepository taskRepository, ICacheService cacheService)
    {
        _userRepository = userRepository;
        _taskRepository = taskRepository;
        _cacheService = cacheService;
    }

    public async Task<EmployeeStatusResponse?> GetEmployeeStatusAsync(Guid employeeId)
    {
        var cacheKey = $"employee:{employeeId}:dashboard";
        var cached = await _cacheService.GetAsync<EmployeeStatusResponse>(cacheKey);
        if (cached != null) return cached;

        var user = await _userRepository.GetByIdAsync(employeeId);
        if (user == null) return null;

        var tasks = await _taskRepository.GetByAssigneeAsync(employeeId);
        var taskList = tasks.ToList();

        var projects = taskList
            .GroupBy(t => t.Project)
            .Where(g => g.Key != null)
            .Select(g => new ProjectSummary(g.Key.Id, g.Key.Name, g.Key.Status, g.Count()))
            .ToList();

        var upcoming = taskList
            .Where(t => t.DueDate.HasValue && t.DueDate.Value > DateTime.UtcNow && t.Status != "done")
            .OrderBy(t => t.DueDate)
            .Take(5)
            .Select(t => new UpcomingDeadline(t.Id, t.Title, t.Project?.Name ?? string.Empty, t.DueDate!.Value))
            .ToList();

        var response = new EmployeeStatusResponse(
            user.Id, user.Name, user.Email, projects,
            taskList.Count,
            taskList.Count(t => t.Status == "todo"),
            taskList.Count(t => t.Status == "in-progress"),
            taskList.Count(t => t.Status == "done"),
            upcoming
        );

        await _cacheService.SetAsync(cacheKey, response, TimeSpan.FromMinutes(5));
        return response;
    }

    public async Task<EmployeeSummaryResponse> GetEmployeeSummaryAsync()
    {
        var employees = await _userRepository.GetAllEmployeesAsync();
        var result = new List<EmployeeStatusResponse>();

        foreach (var emp in employees)
        {
            var status = await GetEmployeeStatusAsync(emp.Id);
            if (status != null) result.Add(status);
        }

        return new EmployeeSummaryResponse(result);
    }
}
