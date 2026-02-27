namespace TaskManagement.Application.DTOs;

public record CreateProjectRequest(string Name, string Client, DateTime StartDate, DateTime? EndDate, string Status);
public record UpdateProjectRequest(string Name, string Client, DateTime StartDate, DateTime? EndDate, string Status);
public record ProjectResponse(Guid Id, string Name, string Client, string Status, DateTime StartDate, DateTime? EndDate, Guid OwnerId, string OwnerName);
