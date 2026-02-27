using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using TaskManagement.Application.Services;

namespace TaskManagement.WebApi.Controllers;

[ApiController]
[Authorize]
public class DashboardController : ControllerBase
{
    private readonly IDashboardService _dashboardService;

    public DashboardController(IDashboardService dashboardService)
    {
        _dashboardService = dashboardService;
    }

    [HttpGet("api/employees/{id}/status")]
    public async Task<IActionResult> GetEmployeeStatus(Guid id)
    {
        var result = await _dashboardService.GetEmployeeStatusAsync(id);
        if (result == null) return NotFound();
        return Ok(result);
    }

    [HttpGet("api/dashboard/employee-summary")]
    [Authorize(Roles = "admin,manager")]
    public async Task<IActionResult> GetEmployeeSummary()
    {
        var result = await _dashboardService.GetEmployeeSummaryAsync();
        return Ok(result);
    }
}
