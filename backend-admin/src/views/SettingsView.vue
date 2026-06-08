<template>
  <section class="panel stack">
    <div class="section-head">
      <div>
        <h2>系统设置</h2>
        <p>云端接入、地图配置、审核规则和品牌信息。</p>
      </div>
    </div>
    <div class="card-grid">
      <div class="card">
        <span class="badge" :class="store.service.ok ? 'green' : 'amber'">{{ store.service.ok ? "在线" : "离线" }}</span>
        <h3>API 服务</h3>
        <p class="meta">{{ adminApi.baseUrl }}</p>
        <button class="ghost-btn" @click="store.refreshAll">测试连接</button>
      </div>
      <div class="card">
        <span class="badge slate">Map</span>
        <h3>地图策略</h3>
        <p class="meta">坐标、标记、围栏与敏感位置模糊化。</p>
      </div>
      <div class="card">
        <span class="badge slate">Audit</span>
        <h3>审核规则</h3>
        <p class="meta">所有状态变更通过 API 留下审计记录。</p>
      </div>
    </div>
  </section>
</template>

<script setup>
import { adminApi } from "../services/api";
import { useAdminStore } from "../stores/app";

const store = useAdminStore();
</script>
