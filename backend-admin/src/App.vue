<template>
  <div class="app-shell">
    <aside class="sidebar">
      <div>
        <div class="brand">
          <span class="brand-mark"></span>
          <div>
            <strong>流浪动物地图</strong>
            <p>运营后台</p>
          </div>
        </div>

        <nav class="nav">
          <RouterLink v-for="item in navItems" :key="item.path" :to="item.path" class="nav-item" active-class="is-active">
            <span>{{ item.label }}</span>
            <small>{{ item.hint }}</small>
          </RouterLink>
        </nav>
      </div>

      <div class="sidebar-footer">
        <div class="service-line">
          <span class="status-dot" :class="{ online: store.service.ok }"></span>
          <span>{{ store.service.ok ? store.service.repository : "API 离线" }}</span>
        </div>
        <div class="meta">最后同步 {{ store.lastSyncedAt || "尚未同步" }}</div>
      </div>
    </aside>

    <div class="main">
      <header class="topbar">
        <div>
          <p class="eyebrow">Rescue operations</p>
          <h1>{{ pageTitle }}</h1>
        </div>
        <div class="topbar-actions">
          <button class="ghost-btn" :disabled="store.loading" @click="store.refreshAll">
            {{ store.loading ? "同步中" : "同步云端" }}
          </button>
          <RouterLink class="primary-btn button-link" to="/tasks">新建任务</RouterLink>
        </div>
      </header>

      <div v-if="store.error" class="alert">
        API 暂不可用：{{ store.error }}。请启动 `backend-api` 后重试。
      </div>

      <main class="content">
        <RouterView />
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";
import { useAdminStore } from "./stores/app";

const route = useRoute();
const store = useAdminStore();
const navItems = [
  { path: "/", label: "总览", hint: "stats / health" },
  { path: "/animals", label: "动物", hint: "ledger / map" },
  { path: "/reports", label: "线索", hint: "review queue" },
  { path: "/tasks", label: "任务", hint: "dispatch" },
  { path: "/feed", label: "动态", hint: "community" },
  { path: "/users", label: "用户", hint: "volunteers" },
  { path: "/settings", label: "设置", hint: "rules / api" },
];

const titles = {
  "/": "总览",
  "/animals": "动物档案",
  "/reports": "线索审核",
  "/tasks": "任务调度",
  "/feed": "社区管理",
  "/users": "用户管理",
  "/settings": "系统设置",
  "/login": "登录",
};

const pageTitle = computed(() => titles[route.path] || "后台管理");
</script>
