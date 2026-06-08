# 完成审计

目标：根据现有设计完成微信小程序版本开发，并使用小程序云开发完成全部功能。

## 本地已完成

| 要求 | 当前证据 |
| --- | --- |
| 微信小程序工程 | `app.json`、`project.config.json`、`pages/`、`app.js`、`app.wxss` |
| 云开发初始化 | `app.js` 调用 `wx.cloud.init`，环境配置在 `config/cloud.js` |
| 原生 tabBar | `app.json` 配置地图、发布、任务、社区、我的五个 tab |
| 地图首页 | `pages/index/` 使用原生 `map`，支持 marker、搜索、筛选、详情跳转 |
| 动物档案 | `pages/detail/` 展示封面、状态、位置、指标、时间线、关联任务 |
| 发布线索 | `pages/report/` 支持类型、紧急程度、位置、照片、备注，调用 `reportAnimal` |
| 任务接单/回执 | `pages/tasks/` 支持筛选、接单、文字回执、照片回执，调用 `updateTask` |
| 社区动态 | `pages/feed/` 支持分类筛选，关联动态可跳转档案 |
| 个人中心 | `pages/profile/` 展示认证、统计、关注动物列表 |
| 关注动物 | `toggleFollow` 云函数同步用户关注和动物关注数 |
| 补充目击 | `addSighting` 云函数同步目击记录、档案、社区和个人统计 |
| 种子数据 | `initData` 云函数按 ID 幂等写入，不覆盖已有数据 |
| 云函数依赖 | 每个云函数都有 `package.json` 和 `package-lock.json` |
| 数据库规则 | `database.rules.json` 覆盖 `animals/tasks/posts/reports/sightings/users` |
| 部署说明 | `README.md`、`DATABASE.md` 包含部署步骤和集合字段 |
| 本地校验 | `npm run check` 通过，包含云函数 lockfile 准备和结构校验 |

## 已运行的本地验证

```bash
npm run check
```

结果：通过。

```bash
node --check
```

范围：`wechat-mini-program` 下所有 `.js` 文件。

结果：通过。

```bash
JSON.parse
```

范围：`wechat-mini-program` 下所有 `.json` 文件。

结果：通过。

## 需要在微信开发者工具中完成的外部验证

当前 shell 环境没有可用的微信开发者工具 CLI，也没有已绑定的小程序云环境，因此以下项目无法在本地命令行证明：

1. 云函数上传并部署成功。
2. 数据库集合和权限规则在真实云环境中生效。
3. 模拟器/真机中地图、定位、图片上传、云函数调用全链路成功。
4. 首次启动自动初始化种子数据。
5. README 验收清单 1-10 项在真实小程序环境中全部通过。

这些项目需要在微信开发者工具中打开 `wechat-mini-program` 后验证。

