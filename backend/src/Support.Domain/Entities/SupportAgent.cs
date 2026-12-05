namespace Support.Domain.Entities;

public class SupportAgent
{
    public Guid Id { get; private set; }
    public string Name { get; private set; }
    public string Email { get; private set; }
    public bool IsActive { get; private set; }
    public DateTime CreatedAt { get; private set; }

    private SupportAgent()
    {
        Name = string.Empty;
        Email = string.Empty;
    }

    public SupportAgent(string name, string email)
    {
        Id = Guid.NewGuid();
        Name = name;
        Email = email;
        IsActive = true;
        CreatedAt = DateTime.UtcNow;
    }
}