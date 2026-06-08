export const initialData = {
  animals: [
    { id: "AN-001", name: "小橙", species: "猫", trait: "左耳缺口", status: "verified", urgency: "normal", location: "青龙桥附近", latitude: 30.27442, longitude: 120.15518, sightings: 14, followers: 32, tasks: 1, updatedAt: "2 分钟前" },
    { id: "AN-002", name: "小白", species: "狗", trait: "后腿轻微跛行", status: "urgent", urgency: "urgent", location: "城西桥下辅路", latitude: 30.27936, longitude: 120.14592, sightings: 7, followers: 18, tasks: 2, updatedAt: "刚刚" },
    { id: "AN-003", name: "墨点", species: "猫", trait: "奶牛色", status: "stable", urgency: "stable", location: "桂花公园东门", latitude: 30.26781, longitude: 120.16402, sightings: 19, followers: 21, tasks: 0, updatedAt: "18 分钟前" }
  ],
  reports: [
    { id: "RP-001", title: "城西桥下发现跛行犬", reporter: "林夏", status: "pending", createdAt: "10 分钟前", location: "城西桥下辅路", detail: "需要尽快复核并派车。" },
    { id: "RP-002", title: "青龙桥投喂点新增猫粮桶", reporter: "阿风", status: "approved", createdAt: "26 分钟前", location: "青龙桥附近", detail: "已同步到投喂点地图。" }
  ],
  tasks: [
    { id: "TK-001", animalId: "AN-002", title: "小白现场转运", status: "doing", priority: "urgent", assignee: "林夏", dueAt: "今天 18:30" },
    { id: "TK-002", animalId: "AN-001", title: "补充投喂点清水", status: "open", priority: "normal", assignee: "未分配", dueAt: "今天 20:00" },
    { id: "TK-003", animalId: "AN-001", title: "小橙体外驱虫回执", status: "done", priority: "normal", assignee: "阿风", dueAt: "已完成" }
  ],
  feed: [
    { id: "FD-001", kind: "投喂点", title: "青龙桥投喂点已更换防雨箱", body: "志愿者上传了新的现场照片，周边线索稳定。", status: "published", createdAt: "5 分钟前" },
    { id: "FD-002", kind: "回执", title: "小白转运已提交回执", body: "任务完成状态已同步给管理端。", status: "published", createdAt: "22 分钟前" }
  ],
  users: [
    { id: "USR-001", name: "林夏", role: "志愿者", city: "杭州", verified: true, status: "active", completedTasks: 28 },
    { id: "USR-002", name: "阿风", role: "志愿者", city: "杭州", verified: true, status: "active", completedTasks: 19 },
    { id: "USR-003", name: "Mia", role: "管理员", city: "杭州", verified: true, status: "active", completedTasks: 0 }
  ],
  auditLogs: []
};
