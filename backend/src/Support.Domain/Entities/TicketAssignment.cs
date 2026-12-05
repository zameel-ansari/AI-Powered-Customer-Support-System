namespace Support.Domain.Entities;

public class TicketAssignment
{
    public Guid Id { get; private set; }
    public Guid TicketId { get; private set; }
    public Guid? PreviousUserId { get; private set; }
    public Guid? AssignedToUserId { get; private set; }
    public Guid ChangedByUserId { get; private set; }
    public DateTime ChangedAt { get; private set; }

    private TicketAssignment() { }

    public TicketAssignment(
        Guid ticketId,
        Guid? previousUserId,
        Guid? assignedToUserId,
        Guid changedByUserId)
    {
        Id = Guid.NewGuid();
        TicketId = ticketId;
        PreviousUserId = previousUserId;
        AssignedToUserId = assignedToUserId;
        ChangedByUserId = changedByUserId;
        ChangedAt = DateTime.UtcNow;
    }
}