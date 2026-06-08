<template>
  <section class="panel stack">
    <div class="section-head">
      <div>
        <h2>社区动态</h2>
        <p>投喂点、回执和志愿者协作记录。</p>
      </div>
    </div>

    <div class="stack">
      <div v-for="item in store.feed" :key="item.id" class="card">
        <div class="card-row">
          <span class="badge amber">{{ item.kind }}</span>
          <span class="badge" :class="item.status === 'published' ? 'green' : 'slate'">{{ item.status }}</span>
        </div>
        <h3>{{ item.title }}</h3>
        <p class="meta">{{ item.body }}</p>
        <div class="action-row">
          <button v-if="item.status === 'published'" class="ghost-btn" @click="store.updatePost(item.id, { status: 'hidden' })">隐藏</button>
          <button v-else class="primary-btn" @click="store.updatePost(item.id, { status: 'published' })">重新发布</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useAdminStore } from "../stores/app";

const store = useAdminStore();
</script>
