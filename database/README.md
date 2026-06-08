# 流浪动物地图数据库设计

目标：同时支撑 iOS、Android、微信小程序与后台管理。

## 设计原则

- 事件驱动，围绕动物、目击、任务、动态、用户、附件展开。
- 读写分离，后台管理层只做审核、分发、统计和配置。
- 时间线优先，所有关键对象都保留创建、更新、审核和流转记录。
- 统一状态机，避免不同端对同一实体出现不同含义。

## 主要实体

- `admins` 运营管理员
- `users` 志愿者与普通用户
- `animals` 动物档案
- `animal_sightings` 现场目击
- `reports` 用户上报与审核队列
- `animal_followers` 动物关注关系
- `rescue_tasks` 救助任务
- `task_members` 任务参与人
- `community_posts` 社区动态
- `attachments` 图片、视频和文件
- `audit_logs` 审核和流转日志

## 状态枚举

- 动物状态：`pending` / `verified` / `urgent` / `stable` / `adopted`
- 任务状态：`open` / `assigned` / `doing` / `done` / `closed`
- 帖子状态：`draft` / `published` / `hidden` / `deleted`
- 用户状态：`active` / `blocked` / `pending_review`

## 适配端

- iOS：SwiftUI
- Android：Jetpack Compose
- 后台：Vue 3 + Vite + Pinia + Vue Router
