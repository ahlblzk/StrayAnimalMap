const cloud = require("wx-server-sdk");

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

exports.main = async (event) => {
  const context = cloud.getWXContext();
  const { animalId, action } = event || {};
  if (!animalId || !action) {
    throw new Error("animalId and action are required");
  }

  const now = db.serverDate();
  const userRes = await db.collection("users").where({ openid: context.OPENID }).get();
  if (!userRes.data.length) {
    throw new Error("user profile not found");
  }
  const user = userRes.data[0];
  const follows = Array.isArray(user.follows) ? user.follows.slice() : [];
  const exists = follows.includes(animalId);

  if (action === "follow" && !exists) {
    follows.push(animalId);
    await db.collection("animals").where({ id: animalId }).update({
      data: {
        followers: db.command.inc(1),
        updatedAt: now,
      },
    });
  }

  if (action === "unfollow" && exists) {
    const nextFollows = follows.filter((item) => item !== animalId);
    await db.collection("animals").where({ id: animalId }).update({
      data: {
        followers: db.command.inc(-1),
        updatedAt: now,
      },
    });
    follows.splice(0, follows.length, ...nextFollows);
  }

  await db.collection("users").where({ openid: context.OPENID }).update({
    data: {
      follows,
      updatedAt: now,
    },
  });

  return {
    follows,
  };
};

