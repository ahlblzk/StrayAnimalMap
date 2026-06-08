<template>
  <section class="panel stack">
    <div class="section-head">
      <div>
        <h2>动物档案</h2>
        <p>统一管理现场状态、位置、目击和关注关系。</p>
      </div>
      <input v-model="query" class="control search-control" placeholder="搜索编号 / 名称 / 地点" />
    </div>

    <div class="table-shell">
      <table>
        <thead>
          <tr>
            <th>编号</th>
            <th>名称</th>
            <th>状态</th>
            <th>位置</th>
            <th>目击</th>
            <th>关注</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="animal in filteredAnimals" :key="animal.id">
            <td>{{ animal.id }}</td>
            <td>
              <strong>{{ animal.name }}</strong>
              <div class="meta">{{ animal.species }} · {{ animal.trait }}</div>
            </td>
            <td><span class="badge" :class="tone(animal.urgency)">{{ animal.status }}</span></td>
            <td>{{ animal.location }}</td>
            <td>{{ animal.sightings }}</td>
            <td>{{ animal.followers }}</td>
            <td>
              <select class="control compact" :value="animal.status" @change="store.updateAnimal(animal.id, { status: $event.target.value })">
                <option value="pending">待确认</option>
                <option value="verified">已确认</option>
                <option value="urgent">紧急</option>
                <option value="stable">稳定</option>
                <option value="adopted">已领养</option>
              </select>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from "vue";
import { useAdminStore } from "../stores/app";

const store = useAdminStore();
const query = ref("");
const filteredAnimals = computed(() => {
  const keyword = query.value.trim().toLowerCase();
  if (!keyword) return store.animals;
  return store.animals.filter((animal) => JSON.stringify(animal).toLowerCase().includes(keyword));
});
const tone = (urgency) => urgency === "urgent" ? "amber" : urgency === "stable" ? "green" : "slate";
</script>
