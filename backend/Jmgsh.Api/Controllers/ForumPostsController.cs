using Jmgsh.Api.Models;
using Jmgsh.Api.Services;
using Microsoft.AspNetCore.Mvc;

namespace Jmgsh.Api.Controllers;

[ApiController]
[Route("api/posts")]
public sealed class ForumPostsController(IForumPostService postService) : ControllerBase
{
    [HttpGet]
    public ActionResult<IReadOnlyList<ForumPost>> GetAll([FromQuery] string? category)
    {
        return Ok(postService.GetAll(category));
    }

    [HttpGet("{id:int}")]
    public ActionResult<ForumPost> GetById(int id)
    {
        var post = postService.GetById(id);
        return post is null ? NotFound() : Ok(post);
    }

    [HttpPost]
    public ActionResult<ForumPost> Create(CreateForumPostRequest request)
    {
        var post = postService.Create(request);
        return CreatedAtAction(nameof(GetById), new { id = post.Id }, post);
    }
}
