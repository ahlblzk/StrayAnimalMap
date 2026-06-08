<template>
  <section class="panel stack">
    <div class="section-head">
      <div>
        <h2>线索审核</h2>
        <p>进入队列的线索先判断，再转成动物档案或救助任务。</p>
      </div>
      <span class="badge amber">{{ store.pendingReports }} pending</span>
    </div>

    <div class="stack">
      <div v-for="report in store.reports" :key="report.id" class="card">
        <div class="card-row">
          <div>
            <strong>{{ report.title }}</strong>
            <div class="meta">{{ report.reporter }} · {{ report.location }}</div>
            <p>{{ report.detail }}</p>
          </div>
          <span class="badge" :class="report.status === 'approved' ? 'green' : 'amber'">{{ report.status }}</span>
        </div>
        <div v-if="report.status === 'pending'" class="action-row">
          <button class="primary-btn" @click="store.reviewReport(report.id, 'approved')">通过</button>
          <button class="ghost-btn" @click="store.reviewReport(report.id, 'rejected')">驳回</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useAdminStore } from "../stores/app";

const store = useAdminStore();
</script>
