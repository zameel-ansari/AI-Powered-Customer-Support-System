namespace Support.Application.Features.Users;

public record SupportAgentDto(
    Guid Id,
    string FullName,
    string Email
);

public record TicketAssignmentDto(
    Guid TicketId,
    Guid? AssignedToUserId,
    string? AssignedToName,
    DateTime? AssignedAt
);

public record TicketAssignmentHistoryDto(
    Guid Id,
    Guid TicketId,
    Guid? PreviousUserId,
    Guid? AssignedToUserId,
    string? PreviousUserName,
    string? AssignedToName,
    Guid ChangedByUserId,
    string ChangedByName,
    DateTime ChangedAt
);

public record AssignTicketRequest(Guid? AssignedToUserId);