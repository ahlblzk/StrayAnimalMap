const cloud = require("wx-server-sdk");

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

exports.main = async (event) => {
  const context = cloud.getWXContext();
  const { animalId, note = "", location = "", latitude, longitude, image = "" } = event || {};
  if (!animalId || !note) {
    throw new Error("animalId and note are required");
  }

  const now = db.serverDate();
  const animalQuery = await db.collection("animals").where({ id: animalId }).get();
  if (!animalQuery.data.length) {
    throw new Error("animal not found");
  }
  const animal = animalQuery.data[0];
  const updateItem = {
    time: "刚刚",
    body: note,
    location: location || animal.location,
    image,
    creatorOpenid: context.OPENID,
  };
  const currentUpdates = Array.isArray(animal.updates) ? animal.updates : [];
  const nextUpdates = [updateItem, ...currentUpdates].slice(0, 20);

  await db.collection("sightings").add({
    data: {
      id: `sighting-${Date.now()}`,
      animalId,
      note,
      location: location || animal.location,
      latitude: Number(latitude) || animal.latitude,
      longitude: Number(longitude) || animal.longitude,
      image,
      creatorOpenid: context.OPENID,
      createdAt: now,
      updatedAt: now,
    },
  });

  await db.collection("animals").where({ id: animalId }).update({
    data: {
      sightings: db.command.inc(1),
      lastSeen: "刚刚",
      location: location || animal.location,
      latitude: Number(latitude) || animal.latitude,
      longitude: Number(longitude) || animal.longitude,
      updates: nextUpdates,
      updatedAt: now,
    },
  });

  await db.collection("users").where({ openid: context.OPENID }).update({
    data: {
      "stats.sightingCount": db.command.inc(1),
      updatedAt: now,
    },
  });

  await db.collection("posts").add({
    data: {
      id: `post-sighting-${Date.now()}`,
      kind: "目击",
      title: `${animal.name} 有新的现场目击`,
      body: note,
      image,
      animalId,
      creatorOpenid: context.OPENID,
      createdAt: now,
      updatedAt: now,
    },
  });

  return { animalId, added: true };
};
