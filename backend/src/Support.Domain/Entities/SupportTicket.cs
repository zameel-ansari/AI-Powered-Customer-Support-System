using Support.Domain.Enums;

namespace Support.Domain.Entities;

public class SupportTicket
{
    public Guid Id { get; private set; }
    public string TicketNumber { get; private set; }
    public string Title { get; private set; }
    public string Description { get; private set; }
    public string CustomerEmail { get; private set; }
    public TicketCategory Category { get; private set; }
    public TicketPriority Priority { get; private set; }
    public TicketStatus Status { get; private set; }
    public DateTime CreatedAt { get; private set; }
    public DateTime? UpdatedAt { get; private set; }

    public Guid? AssignedToUserId { get; private set; }
    public DateTime? AssignedAt { get; private set; }

    private SupportTicket()
    {
        TicketNumber = string.Empty;
        Title = string.Empty;
        Description = string.Empty;
        CustomerEmail = string.Empty;
    }

    public SupportTicket(
        string ticketNumber,
        string title,
        string description,
        string customerEmail,
        TicketCategory category)
    {
        Id = Guid.NewGuid();
        TicketNumber = ticketNumber;
        Title = title;
        Description = description;
        CustomerEmail = customerEmail;
        Category = category;
        Priority = TicketPriority.Medium;
        Status = TicketStatus.Open;
        CreatedAt = DateTime.UtcNow;
    }

    public void AssignPriority(TicketPriority priority)
    {
        Priority = priority;
        UpdatedAt = DateTime.UtcNow;
    }

    public void UpdateStatus(TicketStatus status)
    {
        Status = status;
        UpdatedAt = DateTime.UtcNow;
    }

    public void AssignTo(Guid userId)
    {
        AssignedToUserId = userId;
        AssignedAt = DateTime.UtcNow;
        UpdatedAt = DateTime.UtcNow;
    }

    public void Unassign()
    {
        AssignedToUserId = null;
        AssignedAt = null;
        UpdatedAt = DateTime.UtcNow;
    }

    public void AssignToIfAvailable(Guid? userId)
    {
        if (userId.HasValue)
            AssignTo(userId.Value);
        else
            Unassign();
    }

    
}