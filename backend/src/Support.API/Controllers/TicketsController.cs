using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;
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
    public async Task<IActionResult> GetAll()
    {
        var tickets = await _repository.GetAllAsync();
        return Ok(tickets);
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
}

/*
public record CreateTicketRequest(
    string Title,
    string Description,
    string CustomerEmail,
    TicketCategory Category);

public record UpdateTicketStatusRequest(TicketStatus Status);
*/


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