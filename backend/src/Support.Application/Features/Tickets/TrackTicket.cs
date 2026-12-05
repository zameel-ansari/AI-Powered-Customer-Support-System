namespace Support.Application.Features.Tickets;

public record TrackTicketRequest(
    string TicketNumber,
    string CustomerEmail);

public record TrackTicketResponse(
    string TicketNumber,
    string Title,
    string Status,
    string Priority,
    DateTime CreatedAt,
    DateTime? UpdatedAt);