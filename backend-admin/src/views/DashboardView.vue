<template>
  <section class="stack">
    <div class="hero-grid">
      <article class="panel">
        <div class="section-head">
          <div>
            <h2>运营总览</h2>
            <p>把动物、任务、线索和志愿者的状态放在同一张桌面上。</p>
          </div>
          <span class="badge amber">LIVE OPS</span>
        </div>
        <div class="stat-grid">
          <div v-for="item in store.stats" :key="item.label" class="stat-card">
            <span>{{ item.label }}</span>
            <strong>{{ item.value }}</strong>
            <div class="delta">{{ item.delta }}</div>
          </div>
        </div>
      </article>

      <article class="panel">
        <div class="section-head">
          <div>
            <h2>今日优先</h2>
            <p>需要尽快形成闭环的现场。</p>
          </div>
        </div>
        <div class="stack">
          <div v-for="animal in store.urgentAnimals" :key="animal.id" class="card">
            <div class="card-row">
              <div>
                <strong>{{ animal.name }}</strong>
                <div class="meta">{{ animal.location }}</div>
              </div>
              <span class="badge amber">{{ animal.urgency }}</span>
            </div>
          </div>
          <div v-if="!store.urgentAnimals.length" class="empty-state">当前没有高优先级动物。</div>
        </div>
      </article>
    </div>

    <article class="panel">
      <div class="section-head">
        <div>
          <h2>最近任务</h2>
          <p>审核、分发、执行和回执形成一条清晰时间线。</p>
        </div>
      </div>
      <div class="card-grid">
        <div v-for="task in store.recentTasks" :key="task.id" class="card">
          <span class="badge" :class="task.status === 'done' ? 'green' : 'amber'">{{ task.status }}</span>
          <h3>{{ task.title }}</h3>
          <div class="meta">{{ task.assignee }} · {{ task.dueAt }}</div>
        </div>
      </div>
    </article>
  </section>
</template>

<script setup>
import { useAdminStore } from "../stores/app";

const store = useAdminStore();
</script>
