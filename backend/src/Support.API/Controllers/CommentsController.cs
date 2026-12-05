using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;
using Support.Application.Interfaces;
using Support.Domain.Entities;
using Microsoft.AspNetCore.Authorization;
namespace Support.API.Controllers;

[Authorize]
[ApiController]
[Route("api/tickets/{ticketId:guid}/comments")]
public class CommentsController : ControllerBase
{
    private readonly ISupportTicketRepository _repository;

    public CommentsController(ISupportTicketRepository repository)
    {
        _repository = repository;
    }

    [HttpGet]
    public async Task<IActionResult> GetComments(Guid ticketId)
    {
        var ticket = await _repository.GetByIdAsync(ticketId);

        if (ticket is null)
            return NotFound("Ticket not found.");

        var comments =
            await _repository.GetCommentsByTicketIdAsync(ticketId);

        return Ok(comments);
    }

    [HttpPost]
    public async Task<IActionResult> AddComment(
        Guid ticketId,
        [FromBody] CreateCommentRequest request)
    {
        var ticket = await _repository.GetByIdAsync(ticketId);

        if (ticket is null)
            return NotFound("Ticket not found.");

        var comment = new TicketComment(
            ticketId,
            request.CommentText.Trim(),
            request.Author.Trim());

        await _repository.AddCommentAsync(comment);

        return CreatedAtAction(
            nameof(GetComments),
            new { ticketId },
            comment);
    }
}

public record CreateCommentRequest(
    [Required, StringLength(2000, MinimumLength = 1)]
    string CommentText,

    [Required, StringLength(100, MinimumLength = 2)]
    string Author
);