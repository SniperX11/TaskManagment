namespace TaskManagement.Application.DTOs;

public record CreateTaskRequest(string Title, string Description, Guid? AssigneeId, string Priority, DateTime? DueDate);
public record UpdateTaskRequest(string Title, string Description, Guid? AssigneeId, string Status, string Priority, DateTime? DueDate);
public record UpdateTaskStatusRequest(string Status);
public record TaskResponse(Guid Id, Guid ProjectId, string ProjectName, Guid? AssigneeId, string? AssigneeName, string Title, string Description, string Status, string Priority, DateTime? DueDate, DateTime CreatedAt, DateTime UpdatedAt);
