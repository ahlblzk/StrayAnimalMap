# 多端工程总览

这套工程现在分成六块：

- `wechat-mini-program/`：微信小程序端，云开发方案
- `ios/`：SwiftUI 原生 iOS 工程
- `android/`：Jetpack Compose 原生 Android 工程
- `backend-api/`：统一 REST API，默认内存仓库，可切 PostgreSQL
- `backend-admin/`：Vue 3 运营后台
- `database/`：统一数据库设计与建表脚本

## 设计方向

- 现场端：清晰、克制、偏实用
- 后台端：深色、稳重、琥珀强调色
- 数据层：动物、线索、任务、动态、用户、审计统一建模

## 当前状态

- 微信小程序：已补齐核心页面、云函数和校验脚本
- iOS：已接统一 API，支持地图、上报、任务回执、动态和个人中心
- Android：已接统一 API，支持地图、动物档案、上报、任务回执、动态和个人中心
- 后台：Vue 3 管理端和统一 REST API，支持审核、调度、内容与用户管理
- 数据库：已提供 schema、seed 和 ERD

## 本地运行顺序

1. 启动 `backend-api`
2. 启动 `backend-admin`
3. 使用 iOS / Android 工程连接本地 API

API 默认地址：

- Web / iOS 模拟器：`http://127.0.0.1:8787/api`
- Android 模拟器：`http://10.0.2.2:8787/api`
