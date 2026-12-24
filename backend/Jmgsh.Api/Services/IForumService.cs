using Jmgsh.Api.Models;

namespace Jmgsh.Api.Services;

public interface IForumService
{
    IReadOnlyList<Post> GetAll(string? category = null);
    Post? GetById(int id);
    Post Create(CreatePostRequest request);
}
