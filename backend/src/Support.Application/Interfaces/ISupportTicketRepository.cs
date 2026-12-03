using Support.Application.Features.Tickets;
using Support.Domain.Entities;

namespace Support.Application.Interfaces;

public interface ISupportTicketRepository
{
    Task<SupportTicket?> GetByIdAsync(Guid id);

    Task<(IEnumerable<SupportTicket> Tickets, int TotalCount)>
        GetPagedAsync(TicketQuery query);

    Task AddAsync(SupportTicket ticket);

    Task UpdateAsync(SupportTicket ticket);
}