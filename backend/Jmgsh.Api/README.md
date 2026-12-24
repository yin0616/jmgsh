# JMGSH API

## 啟動

在 `backend/Jmgsh.Api` 執行：

```bash
dotnet run
```

啟動後開啟：

- Swagger UI：`http://localhost:5000/swagger`
- 文章列表：`http://localhost:5000/api/posts`

目前使用記憶體假資料，重啟 API 後資料會恢復。之後再接 PostgreSQL 和登入。
