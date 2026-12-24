using System.ComponentModel.DataAnnotations;

namespace Jmgsh.Api.Models;

public sealed class CreateForumPostRequest
{
    [Required]
    [StringLength(120, MinimumLength = 2)]
    public required string Title { get; init; }

    [Required]
    [StringLength(5000, MinimumLength = 2)]
    public required string Content { get; init; }

    [Required]
    [StringLength(30)]
    public required string Category { get; init; }

    [Required]
    [StringLength(30)]
    public required string Author { get; init; }
}
