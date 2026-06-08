<template>
  <section class="panel stack">
    <div class="section-head">
      <div>
        <h2>用户管理</h2>
        <p>志愿者、管理员与认证状态。</p>
      </div>
    </div>
    <div class="table-shell">
      <table>
        <thead>
          <tr>
            <th>用户</th>
            <th>角色</th>
            <th>城市</th>
            <th>认证</th>
            <th>状态</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in store.users" :key="user.id">
            <td>{{ user.name }}</td>
            <td>{{ user.role }}</td>
            <td>{{ user.city }}</td>
            <td><span class="badge" :class="user.verified ? 'green' : 'slate'">{{ user.verified ? "已认证" : "未认证" }}</span></td>
            <td><span class="badge" :class="user.status === 'active' ? 'green' : 'amber'">{{ user.status }}</span></td>
            <td>
              <div class="action-row">
                <button v-if="!user.verified" class="ghost-btn" @click="store.updateUser(user.id, { verified: true })">认证</button>
                <button v-if="user.status === 'active'" class="ghost-btn" @click="store.updateUser(user.id, { status: 'blocked' })">停用</button>
                <button v-else class="primary-btn" @click="store.updateUser(user.id, { status: 'active' })">恢复</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>

<script setup>
import { useAdminStore } from "../stores/app";

const store = useAdminStore();
</script>
