using Support.Domain.Entities;

namespace Support.Application.Interfaces;

public interface ISupportTicketRepository
{
    Task<SupportTicket?> GetByIdAsync(Guid id);

    Task<IEnumerable<SupportTicket>> GetAllAsync();

    Task AddAsync(SupportTicket ticket);

    Task UpdateAsync(SupportTicket ticket);
}