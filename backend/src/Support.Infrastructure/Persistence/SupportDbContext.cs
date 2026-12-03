using Microsoft.EntityFrameworkCore;
using Support.Domain.Entities;

namespace Support.Infrastructure.Persistence;

public class SupportDbContext : DbContext
{
    public SupportDbContext(DbContextOptions<SupportDbContext> options)
        : base(options)
    {
    }

    public DbSet<SupportTicket> SupportTickets => Set<SupportTicket>();
}