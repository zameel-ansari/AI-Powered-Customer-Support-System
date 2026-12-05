using Support.Domain.Enums;

namespace Support.Application.Features.Tickets;

public record TicketQuery(
    int Page,
    int PageSize,
    string? Search,
    TicketStatus? Status,
    TicketPriority? Priority,
    TicketCategory? Category,
    string SortBy,
    bool SortDescending,
    Guid? AssignedToUserId = null
);