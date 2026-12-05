using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using Support.Domain.Entities;
using Support.Infrastructure.Identity;

namespace Support.Infrastructure.Persistence;

public class SupportDbContext
    : IdentityDbContext<ApplicationUser, IdentityRole<Guid>, Guid>
{
    public SupportDbContext(
        DbContextOptions<SupportDbContext> options)
        : base(options)
    {
    }

    public DbSet<SupportTicket> SupportTickets => Set<SupportTicket>();

    public DbSet<TicketComment> TicketComments => Set<TicketComment>();
    public DbSet<TicketAssignment> TicketAssignments => Set<TicketAssignment>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<TicketComment>()
            .HasOne<SupportTicket>()
            .WithMany()
            .HasForeignKey(c => c.TicketId)
            .OnDelete(DeleteBehavior.Cascade);

            modelBuilder.Entity<TicketAssignment>()
            .HasOne<SupportTicket>()
            .WithMany()
            .HasForeignKey(a => a.TicketId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<TicketAssignment>()
        .HasIndex(a => new { a.TicketId, a.ChangedAt });
    }
}