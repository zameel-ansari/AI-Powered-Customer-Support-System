using Microsoft.EntityFrameworkCore;
using Support.Application.Interfaces;
using Support.Domain.Entities;
using Support.Infrastructure.Persistence;

namespace Support.Infrastructure.Repositories;

public class SupportTicketRepository : ISupportTicketRepository
{
    private readonly SupportDbContext _context;

    public SupportTicketRepository(SupportDbContext context)
    {
        _context = context;
    }

    public async Task<SupportTicket?> GetByIdAsync(Guid id)
    {
        return await _context.SupportTickets.FindAsync(id);
    }

    public async Task<IEnumerable<SupportTicket>> GetAllAsync()
    {
        return await _context.SupportTickets.ToListAsync();
    }

    public async Task AddAsync(SupportTicket ticket)
    {
        await _context.SupportTickets.AddAsync(ticket);
        await _context.SaveChangesAsync();
    }

    public async Task UpdateAsync(SupportTicket ticket)
    {
        _context.SupportTickets.Update(ticket);
        await _context.SaveChangesAsync();
    }
}