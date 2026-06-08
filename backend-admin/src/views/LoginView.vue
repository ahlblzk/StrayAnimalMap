<template>
  <section class="panel login-panel">
    <div class="section-head">
      <div>
        <h2>运营登录</h2>
        <p>输入管理令牌后连接运营 API。</p>
      </div>
    </div>
    <form class="stack" @submit.prevent="login">
      <input v-model="token" class="control" placeholder="管理令牌" type="password" required />
      <button class="primary-btn" type="submit">进入后台</button>
    </form>
  </section>
</template>

<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import { useAdminStore } from "../stores/app";

const token = ref(localStorage.getItem("adminToken") || "local-admin-token");
const router = useRouter();
const store = useAdminStore();

async function login() {
  localStorage.setItem("adminToken", token.value);
  await store.refreshAll();
  router.push("/");
}
</script>
