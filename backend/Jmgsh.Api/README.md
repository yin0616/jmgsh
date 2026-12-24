# JMGSH API

## 啟動

在 `backend/Jmgsh.Api` 執行：

```bash
dotnet run
```

啟動後開啟：

- Swagger UI：`http://localhost:5000/swagger`
- 文章列表：`http://localhost:5000/api/forum`

目前只提供讀取文章列表和單篇文章，使用記憶體假資料，重啟 API 後資料會恢復。之後再接 PostgreSQL 和登入。
