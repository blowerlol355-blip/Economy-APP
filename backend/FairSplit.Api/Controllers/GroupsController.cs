using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using FairSplit.Api.Data;
using FairSplit.Api.Services;
using FairSplit.Api;
using System.Security.Claims;

namespace FairSplit.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class GroupsController : ControllerBase
{
    private readonly FairSplitContext _ctx;
    private readonly DebtSimplificationService _simplifier;

    public GroupsController(FairSplitContext ctx, DebtSimplificationService simplifier)
    {
        _ctx = ctx;
        _simplifier = simplifier;
    }

    [HttpPost("{id}/simplify")]
    [Authorize]
    public async Task<IActionResult> Simplify(Guid id)
    {
        var userId = GetCurrentUserId();
        if (userId == Guid.Empty)
            return Unauthorized();

        // verify user is member of the group
        var isMember = await _ctx.GroupMembers.AnyAsync(g => g.GroupId == id && g.UserId == userId);
        if (!isMember) return Forbid();

        var plan = await _simplifier.SimplifyAsync(id);
        return Ok(plan);
    }

    private Guid GetCurrentUserId()
    {
        var idClaim = User?.FindFirst(ClaimTypes.NameIdentifier)?.Value;
        if (idClaim == null) return Guid.Empty;
        if (Guid.TryParse(idClaim, out var gid)) return gid;
        return Guid.Empty;
    }
}
