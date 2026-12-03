using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;
using Support.Application.Features.Tickets;
using Support.Application.Interfaces;
using Support.Domain.Entities;
using Support.Domain.Enums;

namespace Support.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class TicketsController : ControllerBase
{
    private readonly ISupportTicketRepository _repository;

    public TicketsController(ISupportTicketRepository repository)
    {
        _repository = repository;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll(
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 10,
        [FromQuery] string? search = null,
        [FromQuery] TicketStatus? status = null,
        [FromQuery] TicketPriority? priority = null,
        [FromQuery] TicketCategory? category = null,
        [FromQuery] string sortBy = "createdAt",
        [FromQuery] bool sortDescending = true)
    {
        if (page < 1 || pageSize < 1 || pageSize > 100)
            return BadRequest("Invalid pagination parameters.");

        if (status.HasValue && !Enum.IsDefined(status.Value))
            return BadRequest("Invalid ticket status.");

        if (priority.HasValue && !Enum.IsDefined(priority.Value))
            return BadRequest("Invalid ticket priority.");

        if (category.HasValue && !Enum.IsDefined(category.Value))
            return BadRequest("Invalid ticket category.");

        var allowedSortFields = new[]
        {
            "createdAt",
            "title",
            "priority",
            "status",
            "ticketNumber"
        };

        if (!allowedSortFields.Contains(
                sortBy,
                StringComparer.OrdinalIgnoreCase))
        {
            return BadRequest("Invalid sort field.");
        }

        var query = new TicketQuery(
            page,
            pageSize,
            search,
            status,
            priority,
            category,
            sortBy,
            sortDescending);

        var result = await _repository.GetPagedAsync(query);

        return Ok(new
        {
            Page = page,
            PageSize = pageSize,
            TotalCount = result.TotalCount,
            TotalPages = (int)Math.Ceiling(
                (double)result.TotalCount / pageSize),
            Data = result.Tickets
        });
    }

    [HttpGet("{id:guid}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var ticket = await _repository.GetByIdAsync(id);

        if (ticket is null)
            return NotFound();

        return Ok(ticket);
    }

    [HttpPost]
    public async Task<IActionResult> Create(
        [FromBody] CreateTicketRequest request)
    {
        var ticket = new SupportTicket(
            $"TKT-{Guid.NewGuid():N}"[..12].ToUpperInvariant(),
            request.Title,
            request.Description,
            request.CustomerEmail,
            request.Category);

        await _repository.AddAsync(ticket);

        return CreatedAtAction(
            nameof(GetById),
            new { id = ticket.Id },
            ticket);
    }

    [HttpPatch("{id:guid}/status")]
    public async Task<IActionResult> UpdateStatus(
        Guid id,
        [FromBody] UpdateTicketStatusRequest request)
    {
        var ticket = await _repository.GetByIdAsync(id);

        if (ticket is null)
            return NotFound();

        ticket.UpdateStatus(request.Status);

        await _repository.UpdateAsync(ticket);

        return Ok(ticket);
    }

    [HttpPatch("{id:guid}/priority")]
    public async Task<IActionResult> UpdatePriority(
        Guid id,
        [FromBody] UpdateTicketPriorityRequest request)
    {
        var ticket = await _repository.GetByIdAsync(id);

        if (ticket is null)
            return NotFound();

        ticket.AssignPriority(request.Priority);

        await _repository.UpdateAsync(ticket);

        return Ok(ticket);
    }
}

public record CreateTicketRequest(
    [Required, StringLength(150, MinimumLength = 5)]
    string Title,

    [Required, StringLength(2000, MinimumLength = 10)]
    string Description,

    [Required, EmailAddress]
    string CustomerEmail,

    [EnumDataType(typeof(TicketCategory))]
    TicketCategory Category);

public record UpdateTicketStatusRequest(
    [EnumDataType(typeof(TicketStatus))]
    TicketStatus Status);

public record UpdateTicketPriorityRequest(
    [EnumDataType(typeof(TicketPriority))]
    TicketPriority Priority);