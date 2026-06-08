const cloud = require("wx-server-sdk");
const { animals, tasks, posts, user } = require("./mock-data");

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

async function seedCollection(name, data) {
  await Promise.all(
    data.map(async (item) => {
      const matcher = item.id ? { id: item.id } : { openid: item.openid };
      const exists = await db.collection(name).where(matcher).count();
      if (exists.total > 0) return;
      await db.collection(name).add({
        data: {
          ...item,
          createdAt: item.createdAt || db.serverDate(),
          updatedAt: item.updatedAt || db.serverDate(),
        },
      });
    })
  );
}

async function patchAnimalLocation() {
  const current = await db.collection("animals").get();
  const existingById = new Map(current.data.map((item) => [item.id, item]));
  await Promise.all(
    animals.map(async (animal) => {
      const existing = existingById.get(animal.id);
      if (!existing) return;
      const needsLatitude = typeof existing.latitude !== "number";
      const needsLongitude = typeof existing.longitude !== "number";
      if (!needsLatitude && !needsLongitude) return;
      await db.collection("animals").where({ id: animal.id }).update({
        data: {
          latitude: animal.latitude,
          longitude: animal.longitude,
          updatedAt: db.serverDate(),
        },
      });
    })
  );
}

exports.main = async () => {
  await seedCollection("animals", animals);
  await patchAnimalLocation();
  await seedCollection("tasks", tasks);
  await seedCollection("posts", posts);
  await seedCollection("users", [user]);
  return { seeded: true };
};
