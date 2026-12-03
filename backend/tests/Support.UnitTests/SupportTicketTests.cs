using Support.Domain.Entities;
using Support.Domain.Enums;

namespace Support.UnitTests;

public class SupportTicketTests
{
    [Fact]
    public void NewTicket_ShouldHaveOpenStatusAndMediumPriority()
    {
        var ticket = new SupportTicket(
            "TKT-12345678",
            "Login issue",
            "Unable to log in",
            "customer@example.com",
            TicketCategory.Technical);

        Assert.Equal(TicketStatus.Open, ticket.Status);
        Assert.Equal(TicketPriority.Medium, ticket.Priority);
    }

    [Fact]
    public void UpdateStatus_ShouldChangeTicketStatus()
    {
        var ticket = new SupportTicket(
            "TKT-12345678",
            "Login issue",
            "Unable to log in",
            "customer@example.com",
            TicketCategory.Technical);

        ticket.UpdateStatus(TicketStatus.Resolved);

        Assert.Equal(TicketStatus.Resolved, ticket.Status);
        Assert.NotNull(ticket.UpdatedAt);
    }

    [Fact]
public void AssignPriority_ShouldChangeTicketPriority()
{
    var ticket = new SupportTicket(
        "TKT-12345678",
        "Login issue",
        "Unable to log in",
        "customer@example.com",
        TicketCategory.Technical);

    ticket.AssignPriority(TicketPriority.Critical);

    Assert.Equal(TicketPriority.Critical, ticket.Priority);
    Assert.NotNull(ticket.UpdatedAt);
}
}