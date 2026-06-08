# 流浪动物地图 iOS 工程

风格：Apple HIG，深色底，单一琥珀色强调，低噪声、强层级。

## 工程方式

- 使用 XcodeGen 生成 Xcode 工程
- 配置文件：`project.yml`
- 源码目录：`StrayAnimalMap/`

## 主要页面

- 总览
- 地图
- 动物详情
- 线索发布
- 任务板
- 社区动态
- 个人中心

## 生成工程

```bash
xcodegen generate
```

如果不使用 XcodeGen，也可以直接用 `project.yml` 作为工程蓝本创建 Xcode 工程。

## API

默认从 `Info.plist` 的 `API_BASE_URL` 读取服务地址，当前为 `http://127.0.0.1:8787/api`。服务不可用时会回退到本地样例数据，便于离线调试。

## 校验

```bash
node scripts/check.js
```
