using Support.Application.Features.Users;

namespace Support.Application.Interfaces;

public interface ITicketAssignmentService
{
    Task<IEnumerable<SupportAgentDto>> GetAgentsAsync();

    Task<TicketAssignmentDto> GetAssignmentAsync(Guid ticketId);

    Task<IReadOnlyDictionary<Guid, TicketAssignmentDto>>
        GetAssignmentsAsync(IEnumerable<Guid> ticketIds);

    Task<TicketAssignmentDto> AssignAsync(
        Guid ticketId,
        Guid? assignedToUserId,
        Guid changedByUserId);

    Task<IEnumerable<TicketAssignmentHistoryDto>> GetHistoryAsync(
        Guid ticketId);
}