
using Microsoft.AspNetCore.Mvc;
using Support.Domain.Enums;
using Microsoft.AspNetCore.Authorization;
namespace Support.API.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class CategoriesController : ControllerBase
{
    [HttpGet]
    [AllowAnonymous]
    public IActionResult GetCategories()
    {
        var categories = Enum.GetValues<TicketCategory>()
            .Select(category => new
            {
                Id = (int)category,
                Name = category.ToString()
            });

        return Ok(categories);
    }
}
