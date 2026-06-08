const { fetchList } = require("../../utils/service");

Page({
  data: {
    tasks: [],
    displayTasks: [],
    profile: null,
    filter: "all",
    filters: [
      { key: "all", label: "全部" },
      { key: "open", label: "待接" },
      { key: "mine", label: "我的" },
      { key: "done", label: "已完成" },
    ],
    receiptText: "",
    receiptImage: "",
  },

  async onLoad() {
    await getApp().globalData.readyPromise;
    await this.loadTasks();
  },

  async onPullDownRefresh() {
    try {
      await this.loadTasks();
    } finally {
      wx.stopPullDownRefresh();
    }
  },

  async loadTasks() {
    const [tasks, profile] = await Promise.all([fetchList("tasks"), this.loadProfile()]);
    this.setData({
      tasks,
      profile,
      displayTasks: this.applyFilter(tasks, this.data.filter),
    });
  },

  async loadProfile() {
    const db = wx.cloud.database();
    const openid = getApp().globalData.openid;
    if (!openid) return null;
    const res = await db.collection("users").where({ openid }).get();
    return res.data[0] || null;
  },

  async acceptTask(event) {
    const { id } = event.currentTarget.dataset;
    wx.showLoading({ title: "接单中" });
    try {
      await wx.cloud.callFunction({
        name: "updateTask",
        data: { taskId: id, action: "accept" },
      });
      wx.showToast({ title: "已接单", icon: "success" });
      await this.loadTasks();
    } catch (error) {
      console.warn(error);
      wx.showToast({ title: "操作失败", icon: "none" });
    } finally {
      wx.hideLoading();
    }
  },

  async finishTask(event) {
    const { id } = event.currentTarget.dataset;
    if (!this.data.receiptText.trim()) {
      wx.showToast({ title: "请填写回执内容", icon: "none" });
      return;
    }
    wx.showLoading({ title: "提交中" });
    try {
      let receiptImage = "";
      if (this.data.receiptImage) {
        const upload = await wx.cloud.uploadFile({
          cloudPath: `receipts/${Date.now()}-${Math.random().toString(16).slice(2)}.jpg`,
          filePath: this.data.receiptImage,
        });
        receiptImage = upload.fileID;
      }
      await wx.cloud.callFunction({
        name: "updateTask",
        data: {
          taskId: id,
          action: "finish",
          receiptText: this.data.receiptText.trim(),
          receiptImage,
        },
      });
      wx.showToast({ title: "已回执", icon: "success" });
      this.setData({ receiptText: "", receiptImage: "" });
      await this.loadTasks();
    } catch (error) {
      console.warn(error);
      wx.showToast({ title: "操作失败", icon: "none" });
    } finally {
      wx.hideLoading();
    }
  },

  changeFilter(event) {
    const { key } = event.currentTarget.dataset;
    this.setData({
      filter: key,
      displayTasks: this.applyFilter(this.data.tasks, key),
    });
  },

  updateReceipt(event) {
    this.setData({ receiptText: event.detail.value });
  },

  async chooseReceiptImage() {
    try {
      const result = await wx.chooseMedia({
        count: 1,
        mediaType: ["image"],
        sourceType: ["album", "camera"],
      });
      this.setData({ receiptImage: result.tempFiles[0].tempFilePath });
    } catch (error) {
      console.warn(error);
    }
  },

  applyFilter(tasks, filter) {
    if (filter === "all") return tasks;
    if (filter === "mine") {
      const openid = getApp().globalData.openid;
      return tasks.filter((task) => task.status === "mine" || task.assigneeOpenid === openid);
    }
    return tasks.filter((task) => task.status === filter);
  },

  backHome() {
    wx.switchTab({ url: "/pages/index/index" });
  },
});
