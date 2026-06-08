# 后台管理端

Vue 3 + Vite + Pinia + Vue Router 的运营后台骨架，面向流浪动物地图的审核、调度、用户和内容管理。

## 运行

```bash
cd backend-api
npm install
npm run dev

cd backend-admin
npm install
npm run dev
```

可选环境文件：

```bash
copy .env.example .env
```

## 校验

```bash
npm run check
```

## 结构

- `src/views`：仪表盘、动物档案、线索审核、任务调度、社区动态、用户管理、系统设置
- `src/stores`：Pinia 运营状态和审核、调度操作
- `src/services/api.js`：统一 API 客户端
- `src/styles/theme.css`：深色、安静、琥珀强调色的管理端视觉
