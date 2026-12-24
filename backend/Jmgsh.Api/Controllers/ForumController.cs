using Jmgsh.Api.Models;
using Jmgsh.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace Jmgsh.Api.Controllers;

[ApiController]
[Route("api/forum")]
public sealed class ForumController(IForumService forumService) : ControllerBase
{
    [HttpGet]
    public ActionResult<IReadOnlyList<Post>> GetAll([FromQuery] string? category)
    {
        return Ok(forumService.GetAll(category));
    }

    [HttpGet("{id:int}")]
    public ActionResult<Post> GetById(int id)
    {
        var post = forumService.GetById(id);
        return post is null ? NotFound() : Ok(post);
    }

    [HttpPost]
    public ActionResult<Post> Create(CreatePostRequest request)
    {
        var post = forumService.Create(request);
        return CreatedAtAction(nameof(GetById), new { id = post.Id }, post);
    }
}
