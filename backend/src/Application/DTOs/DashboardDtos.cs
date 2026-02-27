namespace TaskManagement.Application.DTOs;

public record EmployeeStatusResponse(Guid EmployeeId, string Name, string Email, List<ProjectSummary> Projects, int TotalTasks, int TodoTasks, int InProgressTasks, int DoneTasks, List<UpcomingDeadline> UpcomingDeadlines);
public record ProjectSummary(Guid ProjectId, string ProjectName, string Status, int TaskCount);
public record UpcomingDeadline(Guid TaskId, string TaskTitle, string ProjectName, DateTime DueDate);
public record EmployeeSummaryResponse(List<EmployeeStatusResponse> Employees);
