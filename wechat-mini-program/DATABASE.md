# 云数据库集合

在云开发控制台创建以下集合。规则可参考 `database.rules.json` 手动配置。

## animals

动物档案与地图点位。

- `id` 业务 ID
- `name` 名称
- `type` 猫/狗/其他
- `trait` 外观特征
- `status` 待确认/紧急/稳定
- `urgency` normal/urgent/stable
- `location` 文本位置
- `latitude` 纬度
- `longitude` 经度
- `cover` 封面图
- `note` 当前情况
- `health` 健康状态
- `sightings` 目击次数
- `followers` 关注人数
- `tasks` 待任务数
- `updates` 记录数组
- `createdAt` / `updatedAt`

## reports

用户提交的原始线索。

- `id`
- `animalId`
- `type`
- `urgency`
- `trait`
- `location`
- `latitude`
- `longitude`
- `note`
- `cover`
- `creatorOpenid`
- `createdAt` / `updatedAt`

## sightings

档案页补充的目击记录。

- `id`
- `animalId`
- `note`
- `location`
- `latitude`
- `longitude`
- `image`
- `creatorOpenid`
- `createdAt` / `updatedAt`

## tasks

救助任务流转。

- `id`
- `animalId`
- `title`
- `priority`
- `detail`
- `status` open/mine/done
- `assigneeOpenid`
- `receipt`
- `createdAt` / `updatedAt`

## posts

社区动态。

- `id`
- `kind`
- `title`
- `body`
- `image`
- `animalId`
- `taskId`
- `createdAt` / `updatedAt`

## users

用户档案和影响力统计。

- `openid`
- `nickname`
- `avatar`
- `city`
- `verified`
- `follows`
- `stats.sightingCount`
- `stats.acceptedTasks`
- `stats.completedTasks`
- `stats.publishedReports`
- `createdAt` / `updatedAt`
