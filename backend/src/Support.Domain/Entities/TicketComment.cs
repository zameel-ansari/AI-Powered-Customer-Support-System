namespace Support.Domain.Entities;

public class TicketComment
{
    public Guid Id { get; private set; }
    public Guid TicketId { get; private set; }
    public string CommentText { get; private set; }
    public string Author { get; private set; }
    public DateTime CreatedAt { get; private set; }

    private TicketComment()
    {
        CommentText = string.Empty;
        Author = string.Empty;
    }

    public TicketComment(
        Guid ticketId,
        string commentText,
        string author)
    {
        Id = Guid.NewGuid();
        TicketId = ticketId;
        CommentText = commentText;
        Author = author;
        CreatedAt = DateTime.UtcNow;
    }
}