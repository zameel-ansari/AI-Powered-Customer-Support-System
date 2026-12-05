using Microsoft.EntityFrameworkCore;
using Support.Application.Features.Tickets;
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

    public async Task<(IEnumerable<SupportTicket> Tickets, int TotalCount)>
        GetPagedAsync(TicketQuery query)
    {
        var ticketsQuery = _context.SupportTickets.AsNoTracking();

        if (!string.IsNullOrWhiteSpace(query.Search))
        {
            var search = query.Search.Trim();

            ticketsQuery = ticketsQuery.Where(t =>
                t.TicketNumber.Contains(search) ||
                t.Title.Contains(search) ||
                t.Description.Contains(search) ||
                t.CustomerEmail.Contains(search));
        }

        if (query.Status.HasValue)
            ticketsQuery = ticketsQuery.Where(t => t.Status == query.Status);

        if (query.Priority.HasValue)
            ticketsQuery = ticketsQuery.Where(t => t.Priority == query.Priority);

        if (query.Category.HasValue)
            ticketsQuery = ticketsQuery.Where(t => t.Category == query.Category);

            if (query.AssignedToUserId.HasValue)
                {
                    ticketsQuery = ticketsQuery.Where(
                        t => t.AssignedToUserId == query.AssignedToUserId.Value);
                }

        var totalCount = await ticketsQuery.CountAsync();

        ticketsQuery = (query.SortBy.ToLowerInvariant(), query.SortDescending) switch
        {
            ("title", false) => ticketsQuery.OrderBy(t => t.Title),
            ("title", true) => ticketsQuery.OrderByDescending(t => t.Title),

            ("priority", false) => ticketsQuery.OrderBy(t => t.Priority),
            ("priority", true) => ticketsQuery.OrderByDescending(t => t.Priority),

            ("status", false) => ticketsQuery.OrderBy(t => t.Status),
            ("status", true) => ticketsQuery.OrderByDescending(t => t.Status),

            ("ticketnumber", false) => ticketsQuery.OrderBy(t => t.TicketNumber),
            ("ticketnumber", true) => ticketsQuery.OrderByDescending(t => t.TicketNumber),

            ("createdat", false) => ticketsQuery.OrderBy(t => t.CreatedAt),
            _ => ticketsQuery.OrderByDescending(t => t.CreatedAt)
        };

        var tickets = await ticketsQuery
            .Skip((query.Page - 1) * query.PageSize)
            .Take(query.PageSize)
            .ToListAsync();

        return (tickets, totalCount);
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


public async Task AddCommentAsync(TicketComment comment)
{
    await _context.TicketComments.AddAsync(comment);
    await _context.SaveChangesAsync();
}

public async Task<IEnumerable<TicketComment>> GetCommentsByTicketIdAsync(
    Guid ticketId)
{
    return await _context.TicketComments
        .AsNoTracking()
        .Where(c => c.TicketId == ticketId)
        .OrderBy(c => c.CreatedAt)
        .ToListAsync();
}

public async Task<SupportTicket?> GetByTicketNumberAndEmailAsync(
    string ticketNumber,
    string customerEmail)
{
    return await _context.SupportTickets
        .FirstOrDefaultAsync(t =>
            t.TicketNumber == ticketNumber &&
            t.CustomerEmail.ToLower() == customerEmail.ToLower());
}

}