const now = Date.now();

const animals = [
  {
    id: "cat-orange",
    name: "小橘",
    type: "猫",
    trait: "左耳缺角",
    status: "待确认",
    urgency: "normal",
    location: "青年路便利店后巷",
    distance: "0.4km",
    lastSeen: "14 分钟前",
    cover:
      "https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=900&q=80",
    note: "可接近，毛发干净，疑似有固定投喂点。",
    health: "稳定观察",
    sightings: 6,
    followers: 2,
    tasks: 1,
    coords: { top: 42, left: 36 },
    latitude: 30.27442,
    longitude: 120.15518,
    updates: [
      { time: "今天 17:20", body: "志愿者补充猫粮与清水。" },
      { time: "昨天 21:05", body: "发现轻微打喷嚏，建议观察。" },
    ],
    createdAt: new Date(now - 86400000 * 2),
    updatedAt: new Date(now - 1200000),
  },
  {
    id: "dog-white",
    name: "小白",
    type: "狗",
    trait: "后腿跛行",
    status: "紧急",
    urgency: "urgent",
    location: "城西桥下辅路",
    distance: "1.2km",
    lastSeen: "31 分钟前",
    cover:
      "https://images.unsplash.com/photo-1558944351-cd1c0e0b89bb?auto=format&fit=crop&w=900&q=80",
    note: "需要笼具与车辆协助，建议两人同行。",
    health: "疑似外伤",
    sightings: 3,
    followers: 5,
    tasks: 2,
    coords: { top: 26, left: 66 },
    latitude: 30.27936,
    longitude: 120.14592,
    updates: [
      { time: "今天 16:42", body: "志愿者到场确认。" },
      { time: "今天 16:20", body: "社区管理员提升紧急等级。" },
    ],
    createdAt: new Date(now - 86400000 * 4),
    updatedAt: new Date(now - 1800000),
  },
  {
    id: "cat-black",
    name: "墨点",
    type: "猫",
    trait: "奶牛色",
    status: "稳定",
    urgency: "stable",
    location: "桂花公园东门",
    distance: "0.9km",
    lastSeen: "1 小时前",
    cover:
      "https://images.unsplash.com/photo-1495365698707-9b68b1b6f2da?auto=format&fit=crop&w=900&q=80",
    note: "固定投喂点附近活动，已绝育。",
    health: "已绝育",
    sightings: 12,
    followers: 7,
    tasks: 0,
    coords: { top: 58, left: 58 },
    latitude: 30.26781,
    longitude: 120.16402,
    updates: [
      { time: "今天 13:10", body: "投喂点雨棚状态良好。" },
      { time: "本周", body: "已补录绝育信息。" },
    ],
    createdAt: new Date(now - 86400000 * 7),
    updatedAt: new Date(now - 3600000),
  },
];

const tasks = [
  {
    id: "task-dog-transfer",
    animalId: "dog-white",
    title: "小白跛行，需要转运",
    priority: "紧急",
    detail: "桥下辅路，建议两人同行，预计 40 分钟。",
    status: "open",
    assigneeOpenid: "",
    createdAt: new Date(now - 5400000),
    updatedAt: new Date(now - 5400000),
  },
  {
    id: "task-water",
    animalId: "cat-orange",
    title: "补充投喂点清水",
    priority: "今天",
    detail: "青年路花坛，水盆已空。",
    status: "open",
    assigneeOpenid: "",
    createdAt: new Date(now - 3600000),
    updatedAt: new Date(now - 3600000),
  },
  {
    id: "task-deworm",
    animalId: "cat-orange",
    title: "小橘体外驱虫记录",
    priority: "完成",
    detail: "已上传照片回执，等待管理员确认。",
    status: "done",
    assigneeOpenid: "",
    createdAt: new Date(now - 86400000),
    updatedAt: new Date(now - 86400000),
  },
];

const posts = [
  {
    id: "post-feeding-box",
    kind: "投喂点",
    title: "青年路投喂点已更换防雨箱",
    body: "下雨天食物不再泡水，附近 3 只猫状态稳定。",
    image:
      "https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=1200&q=80",
    createdAt: new Date(now - 7200000),
  },
  {
    id: "post-adoption",
    kind: "领养",
    title: "领养回访：奶牛猫“芝麻”适应良好",
    body: "第 14 天回访，已完成免疫预约。",
    image: "",
    createdAt: new Date(now - 10800000),
  },
];

const user = {
  openid: "seed-user",
  nickname: "林夏",
  avatar:
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=80",
  city: "杭州 · 西湖区",
  verified: true,
  follows: ["cat-orange", "dog-white"],
  stats: {
    sightingCount: 19,
    acceptedTasks: 4,
    completedTasks: 3,
    publishedReports: 2,
  },
  createdAt: new Date(now - 86400000 * 20),
  updatedAt: new Date(now - 3600000),
};

module.exports = {
  animals,
  tasks,
  posts,
  user,
};
