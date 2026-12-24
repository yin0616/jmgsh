using Jmgsh.Api.Models;

namespace Jmgsh.Api.Services;

public sealed class InMemoryForumPostService : IForumPostService
{
    private readonly List<ForumPost> _posts =
    [
        new ForumPost
        {
            Id = 1,
            Title = "特殊選才備審資料怎麼準備？",
            Content = "想請問大家會怎麼安排學習歷程和備審資料的順序？",
            Category = "備審資料",
            Author = "景美學妹",
            CreatedAt = DateTimeOffset.UtcNow.AddDays(-2),
            ReplyCount = 6
        },
        new ForumPost
        {
            Id = 2,
            Title = "面試前一週的準備方式分享",
            Content = "整理一些面試前練習自我介紹與模擬問答的方法。",
            Category = "面試經驗",
            Author = "準大學生",
            CreatedAt = DateTimeOffset.UtcNow.AddDays(-1),
            ReplyCount = 12
        }
    ];

    private readonly object _lock = new();
    private int _nextId = 3;

    public IReadOnlyList<ForumPost> GetAll(string? category = null)
    {
        lock (_lock)
        {
            var query = _posts.AsEnumerable();

            if (!string.IsNullOrWhiteSpace(category))
            {
                query = query.Where(post =>
                    post.Category.Equals(category, StringComparison.OrdinalIgnoreCase));
            }

            return query
                .OrderByDescending(post => post.CreatedAt)
                .ToList();
        }
    }

    public ForumPost? GetById(int id)
    {
        lock (_lock)
        {
            return _posts.FirstOrDefault(post => post.Id == id);
        }
    }

    public ForumPost Create(CreateForumPostRequest request)
    {
        lock (_lock)
        {
            var post = new ForumPost
            {
                Id = _nextId++,
                Title = request.Title.Trim(),
                Content = request.Content.Trim(),
                Category = request.Category.Trim(),
                Author = request.Author.Trim(),
                CreatedAt = DateTimeOffset.UtcNow,
                ReplyCount = 0
            };

            _posts.Add(post);
            return post;
        }
    }
}
