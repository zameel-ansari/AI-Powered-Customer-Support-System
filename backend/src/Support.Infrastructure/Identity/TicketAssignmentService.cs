using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Support.Application.Features.Users;
using Support.Application.Interfaces;
using Support.Domain.Entities;
using Support.Infrastructure.Persistence;

namespace Support.Infrastructure.Identity;

public class TicketAssignmentService : ITicketAssignmentService
{
    private readonly SupportDbContext _context;
    private readonly UserManager<ApplicationUser> _userManager;

    public TicketAssignmentService(
        SupportDbContext context,
        UserManager<ApplicationUser> userManager)
    {
        _context = context;
        _userManager = userManager;
    }

    public async Task<IEnumerable<SupportAgentDto>> GetAgentsAsync()
    {
        var users = await _userManager.GetUsersInRoleAsync("SupportAgent");

        return users
            .Where(u => u.IsActive)
            .OrderBy(u => u.FullName)
            .Select(u => new SupportAgentDto(
                u.Id,
                u.FullName,
                u.Email ?? string.Empty));
    }

    public async Task<TicketAssignmentDto> AssignAsync(
        Guid ticketId,
        Guid? assignedToUserId,
        Guid changedByUserId)
    {
        var ticket = await _context.SupportTickets
            .FirstOrDefaultAsync(t => t.Id == ticketId)
            ?? throw new KeyNotFoundException("Ticket not found.");

        if (assignedToUserId.HasValue)
        {
            var agent = await _userManager.FindByIdAsync(
                assignedToUserId.Value.ToString());

            if (agent == null || !agent.IsActive)
                throw new InvalidOperationException(
                    "Support agent does not exist or is inactive.");

            if (!await _userManager.IsInRoleAsync(agent, "SupportAgent"))
                throw new InvalidOperationException(
                    "Selected user is not a support agent.");
        }

        var previousUserId = ticket.AssignedToUserId;

        if (previousUserId == assignedToUserId)
            return await MapAssignmentAsync(ticket);

        ticket.AssignToIfAvailable(assignedToUserId);

        var history = new TicketAssignment(
            ticket.Id,
            previousUserId,
            assignedToUserId,
            changedByUserId);

        await _context.TicketAssignments.AddAsync(history);
        await _context.SaveChangesAsync();

        return await MapAssignmentAsync(ticket);
    }

    public async Task<IEnumerable<TicketAssignmentHistoryDto>> GetHistoryAsync(
        Guid ticketId)
    {
        var ticketExists = await _context.SupportTickets
            .AnyAsync(t => t.Id == ticketId);

        if (!ticketExists)
            throw new KeyNotFoundException("Ticket not found.");

        var history = await _context.TicketAssignments
            .AsNoTracking()
            .Where(a => a.TicketId == ticketId)
            .OrderByDescending(a => a.ChangedAt)
            .ToListAsync();

        var result = new List<TicketAssignmentHistoryDto>();

        foreach (var item in history)
        {
            var previousUser = item.PreviousUserId.HasValue
                ? await _userManager.FindByIdAsync(
                    item.PreviousUserId.Value.ToString())
                : null;

            var assignedUser = item.AssignedToUserId.HasValue
                ? await _userManager.FindByIdAsync(
                    item.AssignedToUserId.Value.ToString())
                : null;

            var changedBy = await _userManager.FindByIdAsync(
                item.ChangedByUserId.ToString());

            result.Add(new TicketAssignmentHistoryDto(
                item.Id,
                item.TicketId,
                item.PreviousUserId,
                item.AssignedToUserId,
                previousUser?.FullName,
                assignedUser?.FullName,
                item.ChangedByUserId,
                changedBy?.FullName ?? "Unknown user",
                item.ChangedAt));
        }

        return result;
    }

    private async Task<TicketAssignmentDto> MapAssignmentAsync(
        SupportTicket ticket)
    {
        var assignedUser = ticket.AssignedToUserId.HasValue
            ? await _userManager.FindByIdAsync(
                ticket.AssignedToUserId.Value.ToString())
            : null;

        return new TicketAssignmentDto(
            ticket.Id,
            ticket.AssignedToUserId,
            assignedUser?.FullName,
            ticket.AssignedAt);
    }


public async Task<TicketAssignmentDto> GetAssignmentAsync(Guid ticketId)
{
    var ticket = await _context.SupportTickets
        .AsNoTracking()
        .FirstOrDefaultAsync(t => t.Id == ticketId)
        ?? throw new KeyNotFoundException("Ticket not found.");

    return await MapAssignmentAsync(ticket);
}

public async Task<IReadOnlyDictionary<Guid, TicketAssignmentDto>>
    GetAssignmentsAsync(IEnumerable<Guid> ticketIds)
{
    var ids = ticketIds.Distinct().ToList();

    var tickets = await _context.SupportTickets
        .AsNoTracking()
        .Where(t => ids.Contains(t.Id))
        .ToListAsync();

    var userIds = tickets
        .Where(t => t.AssignedToUserId.HasValue)
        .Select(t => t.AssignedToUserId!.Value)
        .Distinct()
        .ToList();

    var users = await _context.Users
        .AsNoTracking()
        .Where(u => userIds.Contains(u.Id))
        .ToDictionaryAsync(u => u.Id, u => u.FullName);

    return tickets.ToDictionary(
        t => t.Id,
        t => new TicketAssignmentDto(
            t.Id,
            t.AssignedToUserId,
            t.AssignedToUserId.HasValue &&
            users.TryGetValue(t.AssignedToUserId.Value, out var name)
                ? name
                : null,
            t.AssignedAt));
}

}