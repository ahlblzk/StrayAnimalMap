import { initialData } from "../data/seed.js";

const clone = (value) => structuredClone(value);
const nowLabel = () => new Date().toISOString();
const nextId = (prefix) => `${prefix}-${Date.now().toString(36).toUpperCase()}`;

export class MemoryRepository {
  constructor() {
    this.data = clone(initialData);
  }

  dashboard() {
    return {
      stats: [
        { label: "活跃动物", value: this.data.animals.length, delta: `${this.data.animals.filter((item) => item.status === "urgent").length} urgent` },
        { label: "待审核线索", value: this.data.reports.filter((item) => item.status === "pending").length, delta: "review queue" },
        { label: "执行中任务", value: this.data.tasks.filter((item) => ["open", "assigned", "doing"].includes(item.status)).length, delta: "dispatch" },
        { label: "认证志愿者", value: this.data.users.filter((item) => item.verified).length, delta: "verified" }
      ],
      urgentAnimals: this.data.animals.filter((item) => item.urgency === "urgent"),
      recentTasks: this.data.tasks.slice(0, 4)
    };
  }

  list(kind, filters = {}) {
    let items = clone(this.data[kind] ?? []);
    if (filters.status) items = items.filter((item) => item.status === filters.status);
    if (filters.q) {
      const q = String(filters.q).toLowerCase();
      items = items.filter((item) => JSON.stringify(item).toLowerCase().includes(q));
    }
    return items;
  }

  create(kind, payload, prefix) {
    const item = { id: nextId(prefix), ...payload, createdAt: nowLabel(), updatedAt: nowLabel() };
    this.data[kind].unshift(item);
    this.audit("create", kind, item.id, payload);
    return clone(item);
  }

  update(kind, id, patch) {
    const index = this.data[kind].findIndex((item) => item.id === id);
    if (index < 0) return null;
    this.data[kind][index] = { ...this.data[kind][index], ...patch, updatedAt: nowLabel() };
    this.audit("update", kind, id, patch);
    return clone(this.data[kind][index]);
  }

  audit(action, entityType, entityId, payload) {
    this.data.auditLogs.unshift({
      id: nextId("AUD"),
      actorType: "admin",
      actorId: "local-admin",
      action,
      entityType,
      entityId,
      payload,
      createdAt: nowLabel()
    });
  }
}
