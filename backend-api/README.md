# API 服务

统一服务 iOS、Android、微信小程序和 Vue 管理后台。

默认使用内存仓库，可直接启动演示；配置 PostgreSQL 后会读取 `DATABASE_URL`。

```bash
cd backend-api
npm install
copy .env.example .env
npm run dev
```

默认地址：`http://localhost:8787/api`

管理写操作使用请求头：

```text
Authorization: Bearer local-admin-token
```

接口契约见 `../contracts/openapi.yaml`，数据库建表见 `../database/schema.sql`。
