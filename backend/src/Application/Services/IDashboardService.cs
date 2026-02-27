using TaskManagement.Application.DTOs;

namespace TaskManagement.Application.Services;

public interface IDashboardService
{
    Task<EmployeeStatusResponse?> GetEmployeeStatusAsync(Guid employeeId);
    Task<EmployeeSummaryResponse> GetEmployeeSummaryAsync();
}
