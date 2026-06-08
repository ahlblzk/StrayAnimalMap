<template>
  <section class="stack">
    <article class="panel">
      <div class="section-head">
        <div>
          <h2>新建任务</h2>
          <p>把已确认的现场转换成可执行、可回执的工作。</p>
        </div>
        <button class="ghost-btn" @click="showForm = !showForm">{{ showForm ? "收起" : "展开创建" }}</button>
      </div>
      <form v-if="showForm" class="form-grid" @submit.prevent="submit">
        <label class="field-label">
          <span>任务标题</span>
          <input v-model="form.title" class="control" data-testid="task-title" required placeholder="任务标题" />
        </label>
        <label class="field-label">
          <span>关联动物</span>
          <select v-model="form.animalId" class="control" data-testid="task-animal" required>
          <option disabled value="">关联动物</option>
          <option v-for="animal in store.animals" :key="animal.id" :value="animal.id">{{ animal.name }} · {{ animal.id }}</option>
          </select>
        </label>
        <label class="field-label">
          <span>优先级</span>
          <select v-model="form.priority" class="control" data-testid="task-priority">
          <option value="normal">普通</option>
          <option value="urgent">紧急</option>
          </select>
        </label>
        <label class="field-label">
          <span>截止时间</span>
          <input v-model="form.dueAt" class="control" data-testid="task-due" placeholder="截止时间" />
        </label>
        <button class="primary-btn" type="submit">创建任务</button>
      </form>
    </article>

    <article class="panel stack">
      <div class="section-head">
        <div>
          <h2>任务调度</h2>
          <p>待接、进行中、完成后的任务流。</p>
        </div>
        <span class="badge amber">Dispatch board</span>
      </div>

      <div class="card-grid">
        <div v-for="task in store.tasks" :key="task.id" class="card">
          <div class="card-row">
            <span class="badge" :class="task.status === 'done' ? 'green' : task.priority === 'urgent' ? 'amber' : 'slate'">{{ task.status }}</span>
            <span class="meta">{{ task.id }}</span>
          </div>
          <h3>{{ task.title }}</h3>
          <div class="meta">{{ task.assignee }} · {{ task.dueAt }}</div>
          <div class="action-row">
            <button v-if="task.status === 'open'" class="ghost-btn" @click="store.updateTask(task.id, { status: 'doing' })">开始</button>
            <button v-if="task.status !== 'done'" class="primary-btn" @click="store.updateTask(task.id, { status: 'done' })">完成</button>
          </div>
        </div>
      </div>
    </article>
  </section>
</template>

<script setup>
import { reactive, ref } from "vue";
import { useAdminStore } from "../stores/app";

const store = useAdminStore();
const showForm = ref(false);
const form = reactive({ title: "", animalId: "", priority: "normal", dueAt: "" });

async function submit() {
  await store.createTask({ ...form });
  Object.assign(form, { title: "", animalId: "", priority: "normal", dueAt: "" });
  showForm.value = false;
}
</script>
