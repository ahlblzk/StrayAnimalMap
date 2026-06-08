const cloud = require("wx-server-sdk");

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

exports.main = async (event) => {
  const context = cloud.getWXContext();
  const payload = event || {};
  const id = `animal-${Date.now()}`;
  const urgent = payload.urgency === "urgent";
  const isDog = payload.type === "狗" || payload.type === "dog";
  const isOther = payload.type === "其他" || payload.type === "other";
  const now = db.serverDate();
  const cover =
    payload.image ||
    (isDog
      ? "https://images.unsplash.com/photo-1558944351-cd1c0e0b89bb?auto=format&fit=crop&w=900&q=80"
      : "https://images.unsplash.com/photo-1511044568932-338cba0ad803?auto=format&fit=crop&w=900&q=80");

  const animal = {
    id,
    name: isOther ? "新发现动物" : isDog ? "新发现小狗" : "新发现小猫",
    type: payload.type || "猫",
    trait: payload.trait || "待补充",
    status: urgent ? "紧急" : "待确认",
    urgency: urgent ? "urgent" : "normal",
    location: payload.location,
    distance: "0.1km",
    lastSeen: "刚刚",
    cover,
    note: payload.note,
    health: urgent ? "需要尽快确认" : "等待现场复核",
    sightings: 1,
    followers: 0,
    tasks: urgent ? 1 : 0,
    coords: {
      top: payload.top || 36,
      left: payload.left || 48,
    },
    latitude: Number(payload.latitude) || 30.27442,
    longitude: Number(payload.longitude) || 120.15518,
    updates: [
      {
        time: "刚刚",
        body: "你发布了新的现场线索。",
      },
    ],
    creatorOpenid: context.OPENID,
    createdAt: now,
    updatedAt: now,
  };

  const animalRes = await db.collection("animals").add({ data: animal });
  const reportRes = await db.collection("reports").add({
    data: {
      id: `report-${Date.now()}`,
      animalId: id,
      ...payload,
      cover,
      creatorOpenid: context.OPENID,
      createdAt: now,
      updatedAt: now,
    },
  });

  await db.collection("users").where({ openid: context.OPENID }).update({
    data: {
      "stats.publishedReports": db.command.inc(1),
      updatedAt: now,
    },
  });

  await db.collection("posts").add({
    data: {
      id: `post-${Date.now()}`,
      kind: "线索",
      title: `${payload.location} 新增${isOther ? "动物" : isDog ? "狗" : "猫"}线索`,
      body: payload.note,
      image: cover,
      createdAt: now,
      updatedAt: now,
    },
  });

  let taskId = "";
  if (urgent) {
    const taskRes = await db.collection("tasks").add({
      data: {
        id: `task-${Date.now()}`,
        animalId: id,
        title: `${animal.name}需要现场确认`,
        priority: "紧急",
        detail: `${payload.location}，请携带基础救助物资。`,
        status: "open",
        assigneeOpenid: "",
        createdAt: now,
        updatedAt: now,
      },
    });
    taskId = taskRes._id;
  }

  return {
    animalId: id,
    reportId: reportRes._id,
    taskId,
  };
};
