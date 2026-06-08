import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const required = [
  "README.md",
  "settings.gradle.kts",
  "build.gradle.kts",
  "gradle.properties",
  "app/build.gradle.kts",
  "app/proguard-rules.pro",
  "app/src/main/AndroidManifest.xml",
  "app/src/main/res/values/strings.xml",
  "app/src/main/res/values/themes.xml",
  "app/src/main/java/com/strayanimalmap/MainActivity.kt",
  "app/src/main/java/com/strayanimalmap/data/Models.kt",
  "app/src/main/java/com/strayanimalmap/data/RescueRepository.kt",
  "app/src/main/java/com/strayanimalmap/ui/state/RescueViewModel.kt",
  "app/src/main/java/com/strayanimalmap/ui/theme/Color.kt",
  "app/src/main/java/com/strayanimalmap/ui/theme/Theme.kt",
  "app/src/main/java/com/strayanimalmap/ui/theme/Type.kt",
  "app/src/main/java/com/strayanimalmap/ui/components/RescueComponents.kt",
  "app/src/main/java/com/strayanimalmap/ui/navigation/AppNavGraph.kt",
  "app/src/main/java/com/strayanimalmap/ui/screens/DashboardScreen.kt",
  "app/src/main/java/com/strayanimalmap/ui/screens/MapScreen.kt",
  "app/src/main/java/com/strayanimalmap/ui/screens/AnimalsScreen.kt",
  "app/src/main/java/com/strayanimalmap/ui/screens/ReportsScreen.kt",
  "app/src/main/java/com/strayanimalmap/ui/screens/TasksScreen.kt",
  "app/src/main/java/com/strayanimalmap/ui/screens/FeedScreen.kt",
  "app/src/main/java/com/strayanimalmap/ui/screens/ProfileScreen.kt",
  "app/src/main/java/com/strayanimalmap/ui/screens/SettingsScreen.kt",
];

const missing = required.filter((item) => !fs.existsSync(path.join(root, item)));
if (missing.length) {
  console.error("Missing files:");
  for (const item of missing) console.error(`- ${item}`);
  process.exit(1);
}

const buildSource = fs.readFileSync(path.join(root, "app/build.gradle.kts"), "utf8");
for (const token of ["com.android.application", "org.jetbrains.kotlin.android", "org.jetbrains.kotlin.plugin.compose"]) {
  if (!buildSource.includes(token)) {
    console.error(`Missing build plugin: ${token}`);
    process.exit(1);
  }
}

const repositorySource = fs.readFileSync(path.join(root, "app/src/main/java/com/strayanimalmap/data/RescueRepository.kt"), "utf8");
for (const token of ["class ApiRescueRepository", "BuildConfig.API_BASE_URL", "submitReport", "completeTask", "fallback"]) {
  if (!repositorySource.includes(token)) {
    console.error(`Missing Android repository capability: ${token}`);
    process.exit(1);
  }
}

if (!buildSource.includes("API_BASE_URL")) {
  console.error("Missing Android API base URL BuildConfig field.");
  process.exit(1);
}

const allKotlinFiles = fs.readdirSync(path.join(root, "app/src/main/java"), { recursive: true })
  .filter((item) => String(item).endsWith(".kt"))
  .map((item) => String(item).replaceAll("\\", "/"));

if (allKotlinFiles.some((item) => item.includes("com/rescue/"))) {
  console.error("Obsolete Android package com.rescue.strayanimalmap is still present.");
  process.exit(1);
}

for (const wrapperFile of ["gradlew", "gradlew.bat", "scripts/gradle-bootstrap.ps1", "gradle/wrapper/gradle-wrapper.properties"]) {
  if (!fs.existsSync(path.join(root, wrapperFile))) {
    console.error(`Missing Gradle bootstrap file: ${wrapperFile}`);
    process.exit(1);
  }
}

if (!fs.existsSync(path.join(root, "gradle/wrapper/gradle-wrapper.jar"))) {
  console.error("Missing Gradle wrapper jar: gradle/wrapper/gradle-wrapper.jar");
  process.exit(1);
}

console.log("android structure check passed.");
