# 交付审计

## 已完成

- 微信小程序：保留已有云开发版本，含页面、云函数、数据库规则和校验脚本。
- iOS：`ios/` 下提供 SwiftUI 原生工程源码、XcodeGen 配置、Info.plist API 配置、API 客户端、上报、任务回执、地图、社区和个人中心。
- Android：`android/` 下提供 Jetpack Compose 原生工程源码、Material 3 主题、API 仓库、地图巡护、动物档案、线索上报、任务回执、动态和个人中心。
- Android 工程化：已清理旧包名源码，统一为 `com.strayanimalmap`；补充 `gradlew`、`gradlew.bat`、`gradle-wrapper.jar` 和 Gradle 自举脚本。
- 后台管理：`backend-admin/` 使用 Vue 3 + Vite + Pinia + Vue Router，实现审核、调度、动物状态、动态隐藏、用户认证和停用。
- 后台 API：`backend-api/` 提供统一 REST API，默认内存仓库，也可切换 PostgreSQL。
- 数据库设计：`database/schema.sql`、`database/seed.sql`、`database/erd.md` 覆盖动物、线索、关注、目击、任务、动态、用户、附件和审计日志。
- 接口契约：`contracts/openapi.yaml` 定义核心 REST 端点。

## 已验证

- `backend-api`: `npm run check`
- `backend-api`: `npm run smoke`
- `backend-admin`: `npm run check`
- `backend-admin`: `npm run build`
- `android`: `node scripts/check.js`
- `ios`: `node scripts/check.js`
- API 联调：健康检查、提交线索、审核线索、创建任务、完成任务均通过。
- 浏览器联调：Vue 管理端首页、线索审核、任务创建流程均通过。

## 当前环境限制

- iOS：当前 Windows 环境没有 Swift / Xcode / XcodeGen，无法生成并编译 `.xcodeproj`。
- Android：当前 Windows 环境没有 Java / Android SDK / Gradle 命令行，无法执行真实 `assembleDebug`。
- Android wrapper：`gradle-wrapper.jar` 已固化在仓库中，wrapper 文件完整；但当前环境仍缺少 Java / Android SDK，无法真正启动构建。

源码、工程配置、后台运行链路和可执行校验已经补齐；剩余验证需要在对应原生开发环境中完成。
