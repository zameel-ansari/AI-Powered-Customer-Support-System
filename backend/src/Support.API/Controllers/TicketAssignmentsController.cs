using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Support.Application.Features.Users;
using Support.Application.Interfaces;

namespace Support.API.Controllers;

[ApiController]
[Route("api/tickets/{ticketId:guid}/assignment")]
[Authorize]
public class TicketAssignmentsController : ControllerBase
{
    private readonly ITicketAssignmentService _service;

    public TicketAssignmentsController(ITicketAssignmentService service)
    {
        _service = service;
    }

    [HttpGet("~/api/tickets/agents")]
    public async Task<IActionResult> GetAgents()
    {
        return Ok(await _service.GetAgentsAsync());
    }

    [HttpPut]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> Assign(
        Guid ticketId,
        AssignTicketRequest request)
    {
        try
        {
            var userIdValue = User.FindFirstValue(
                ClaimTypes.NameIdentifier);

            if (!Guid.TryParse(userIdValue, out var userId))
                return Unauthorized();

            var result = await _service.AssignAsync(
                ticketId,
                request.AssignedToUserId,
                userId);

            return Ok(result);
        }
        catch (KeyNotFoundException ex)
        {
            return NotFound(new { message = ex.Message });
        }
        catch (InvalidOperationException ex)
        {
            return BadRequest(new { message = ex.Message });
        }
    }

    [HttpGet("history")]
    [Authorize(Roles = "Admin")]
    public async Task<IActionResult> GetHistory(Guid ticketId)
    {
        try
        {
            return Ok(await _service.GetHistoryAsync(ticketId));
        }
        catch (KeyNotFoundException ex)
        {
            return NotFound(new { message = ex.Message });
        }
    }
}