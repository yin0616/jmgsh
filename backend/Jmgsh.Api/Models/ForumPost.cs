namespace Jmgsh.Api.Models;

public sealed class ForumPost
{
    public int Id { get; init; }
    public required string Title { get; init; }
    public required string Content { get; init; }
    public required string Category { get; init; }
    public required string Author { get; init; }
    public DateTimeOffset CreatedAt { get; init; }
    public int ReplyCount { get; init; }
}
