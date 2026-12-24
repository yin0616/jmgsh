using Jmgsh.Api.Models;

namespace Jmgsh.Api.Services;

public interface IForumPostService
{
    IReadOnlyList<ForumPost> GetAll(string? category = null);
    ForumPost? GetById(int id);
    ForumPost Create(CreateForumPostRequest request);
}
