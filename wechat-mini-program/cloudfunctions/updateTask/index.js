const cloud = require("wx-server-sdk");

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

exports.main = async (event) => {
  const context = cloud.getWXContext();
  const { taskId, action, receiptText = "", receiptImage = "" } = event || {};
  if (!taskId || !action) {
    throw new Error("taskId and action are required");
  }

  const now = db.serverDate();
  const taskCollection = db.collection("tasks");
  const taskQuery = await taskCollection.where({ id: taskId }).get();
  if (!taskQuery.data.length) {
    throw new Error("task not found");
  }
  const task = taskQuery.data[0];

  if (action === "accept") {
    let nextStatus = task.status;
    if (task.status === "open") {
      await taskCollection.where({ id: taskId }).update({
        data: {
          status: "mine",
          assigneeOpenid: context.OPENID,
          updatedAt: now,
        },
      });
      await db.collection("users").where({ openid: context.OPENID }).update({
        data: {
          "stats.acceptedTasks": db.command.inc(1),
          updatedAt: now,
        },
      });
      await db.collection("posts").add({
        data: {
          id: `post-task-accept-${Date.now()}`,
          kind: "任务",
          title: `有人接手了：${task.title}`,
          body: task.detail,
          image: "",
          taskId,
          animalId: task.animalId,
          creatorOpenid: context.OPENID,
          createdAt: now,
          updatedAt: now,
        },
      });
      nextStatus = "mine";
    }
    return { status: nextStatus };
  }

  if (action === "finish") {
    let nextStatus = task.status;
    if (task.status !== "mine" && task.status !== "done") {
      throw new Error("task must be accepted before finishing");
    }
    if (task.assigneeOpenid && task.assigneeOpenid !== context.OPENID) {
      throw new Error("task has been assigned to another user");
    }
    if (task.status !== "done") {
      await taskCollection.where({ id: taskId }).update({
        data: {
          status: "done",
          assigneeOpenid: task.assigneeOpenid || context.OPENID,
          receipt: {
            text: receiptText,
            image: receiptImage,
            submittedAt: now,
            submitterOpenid: context.OPENID,
          },
          updatedAt: now,
        },
      });
      await db.collection("animals").where({ id: task.animalId }).update({
        data: {
          tasks: db.command.inc(-1),
          updatedAt: now,
        },
      });
      await db.collection("users").where({ openid: context.OPENID }).update({
        data: {
          "stats.completedTasks": db.command.inc(1),
          updatedAt: now,
        },
      });
      await db.collection("posts").add({
        data: {
          id: `post-task-done-${Date.now()}`,
          kind: "回执",
          title: `任务已完成：${task.title}`,
          body: receiptText || "志愿者已提交完成回执，动物档案和任务状态已同步更新。",
          image: receiptImage,
          taskId,
          animalId: task.animalId,
          creatorOpenid: context.OPENID,
          createdAt: now,
          updatedAt: now,
        },
      });
      nextStatus = "done";
    }
    return { status: nextStatus };
  }

  throw new Error("Unsupported action");
};
