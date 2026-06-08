import { defineStore } from "pinia";
import { adminApi } from "../services/api";

export const useAdminStore = defineStore("admin", {
  state: () => ({
    animals: [],
    feed: [],
    reports: [],
    tasks: [],
    users: [],
    stats: [],
    service: { ok: false, repository: "unknown" },
    loading: false,
    error: "",
    lastSyncedAt: "",
  }),
  getters: {
    recentTasks: (state) => state.tasks.slice(0, 4),
    urgentAnimals: (state) => state.animals.filter((item) => item.urgency === "urgent"),
    pendingReports: (state) => state.reports.filter((item) => item.status === "pending").length,
  },
  actions: {
    async refreshAll() {
      this.loading = true;
      this.error = "";
      try {
        const [health, dashboard, animals, reports, tasks, feed, users] = await Promise.all([
          adminApi.health(),
          adminApi.dashboard(),
          adminApi.list("animals"),
          adminApi.list("reports"),
          adminApi.list("tasks"),
          adminApi.list("feed"),
          adminApi.list("users"),
        ]);
        this.service = health;
        this.stats = dashboard.stats;
        this.animals = animals;
        this.reports = reports;
        this.tasks = tasks;
        this.feed = feed;
        this.users = users;
        this.lastSyncedAt = new Date().toLocaleTimeString();
      } catch (error) {
        this.error = error.message;
        this.service = { ok: false, repository: "offline" };
      } finally {
        this.loading = false;
      }
    },
    async updateAnimal(id, patch) {
      const updated = await adminApi.updateAnimal(id, patch);
      this.animals = this.animals.map((item) => item.id === id ? updated : item);
    },
    async reviewReport(id, status) {
      const updated = await adminApi.reviewReport(id, { status });
      this.reports = this.reports.map((item) => item.id === id ? updated : item);
    },
    async createTask(payload) {
      const task = await adminApi.createTask(payload);
      this.tasks.unshift(task);
    },
    async updateTask(id, patch) {
      const updated = await adminApi.updateTask(id, patch);
      this.tasks = this.tasks.map((item) => item.id === id ? updated : item);
    },
    async updatePost(id, patch) {
      const updated = await adminApi.updatePost(id, patch);
      this.feed = this.feed.map((item) => item.id === id ? updated : item);
    },
    async updateUser(id, patch) {
      const updated = await adminApi.updateUser(id, patch);
      this.users = this.users.map((item) => item.id === id ? updated : item);
    },
  },
});
