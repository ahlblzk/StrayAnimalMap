# Android 客户端

Jetpack Compose + Material 3 的原生 Android 工程骨架，面向流浪动物地图的巡护、上报、调度、社区和个人中心。

## 结构

- `app/src/main/java/com/strayanimalmap/data`：模型与本地仓库
- `app/src/main/java/com/strayanimalmap/ui`：状态、导航、页面和主题
- `app/src/main/res`：基础资源

## 运行

使用 Android Studio 打开 `android/` 目录即可，也可以在安装 Android SDK 后运行：

```bash
./gradlew assembleDebug
```

Windows 下使用：

```powershell
.\gradlew.bat assembleDebug
```

默认 API 地址通过 `BuildConfig.API_BASE_URL` 配置为 `http://10.0.2.2:8787/api`，适配 Android 模拟器访问宿主机本地服务。

工程已包含 `gradlew`、`gradlew.bat` 和自举脚本，缺少本地 Gradle 时会按 `gradle/wrapper/gradle-wrapper.properties` 下载发行包再执行。
当前仓库也已包含 `gradle/wrapper/gradle-wrapper.jar`，可直接作为标准 Gradle wrapper 工程打开。

## 特点

- 深色、安静、琥珀强调色
- 底部导航承载核心任务流
- 仓库层可直接替换为真实 API / 云函数
