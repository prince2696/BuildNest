using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Mvc;

namespace BuildNest.Api.Controllers;

public record QuotationRequest(
    [Required, StringLength(150)] string Name,
    [Required, StringLength(20)] string Phone,
    [Required] string Category,
    [StringLength(100)] string? Item,
    [StringLength(1000)] string? Message);

[ApiController]
[Route("api/quotations")]
public class QuotationsController(ProjectStore store) : ControllerBase
{
    [HttpPost]
    public IActionResult Create(QuotationRequest r)
    {
        if (!Project.Categories.Contains(r.Category)) return BadRequest("Unknown category.");
        store.Save(new Project
        {
            Name = $"Quotation: {r.Item ?? r.Category}",
            Client = r.Name,
            Phone = r.Phone,
            Category = r.Category,
            Notes = r.Message
        });
        return Ok();
    }
}
