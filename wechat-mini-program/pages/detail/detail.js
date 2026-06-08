const { fetchOne, fetchList } = require("../../utils/service");
const { formatRelativeTime } = require("../../utils/format");

Page({
  data: {
    id: "",
    animal: {
      cover: "",
      status: "待确认",
      name: "",
      trait: "",
      location: "",
      lastSeenLabel: "",
      note: "",
      sightings: 0,
      followers: 0,
      updates: [],
    },
    tasks: [],
    isFollowed: false,
    openTaskCount: 0,
    sightingNote: "",
    sightingImage: "",
    latitude: 30.27442,
    longitude: 120.15518,
  },

  async onLoad(query) {
    await getApp().globalData.readyPromise;
    this.setData({ id: query.id || "" });
    await this.loadLocation();
    await this.loadAnimal();
  },

  async onPullDownRefresh() {
    try {
      await this.loadAnimal();
    } finally {
      wx.stopPullDownRefresh();
    }
  },

  async loadAnimal() {
    const animal = await fetchOne("animals", { id: this.data.id });
    const tasks = await fetchList("tasks", { animalId: this.data.id });
    const profile = await this.loadProfile();
    getApp().globalData.userProfile = profile;
    const isFollowed = !!(profile && Array.isArray(profile.follows) && profile.follows.includes(this.data.id));

    if (!animal) {
      wx.showToast({ title: "线索不存在", icon: "none" });
      return;
    }

    this.setData({
      animal: {
        ...animal,
        lastSeenLabel: animal.lastSeen || formatRelativeTime(animal.updatedAt),
      },
      tasks,
      isFollowed,
      openTaskCount: tasks.filter((item) => item.status === "open").length,
    });
  },

  async loadLocation() {
    try {
      const location = await wx.getLocation({ type: "gcj02" });
      this.setData({
        latitude: location.latitude,
        longitude: location.longitude,
      });
    } catch (error) {
      console.warn("getLocation failed", error);
    }
  },

  async loadProfile() {
    const db = wx.cloud.database();
    const openid = getApp().globalData.openid;
    if (!openid) return null;
    const res = await db.collection("users").where({ openid }).get();
    return res.data[0] || null;
  },

  async toggleFollow() {
    wx.showLoading({ title: "处理中" });
    try {
      const action = this.data.isFollowed ? "unfollow" : "follow";
      await wx.cloud.callFunction({
        name: "toggleFollow",
        data: {
          animalId: this.data.id,
          action,
        },
      });
      wx.showToast({ title: action === "follow" ? "已关注" : "已取消", icon: "success" });
      await this.loadAnimal();
    } catch (error) {
      console.warn(error);
      wx.showToast({ title: "操作失败", icon: "none" });
    } finally {
      wx.hideLoading();
    }
  },

  updateSightingNote(event) {
    this.setData({ sightingNote: event.detail.value });
  },

  async chooseSightingImage() {
    try {
      const result = await wx.chooseMedia({
        count: 1,
        mediaType: ["image"],
        sourceType: ["album", "camera"],
      });
      this.setData({ sightingImage: result.tempFiles[0].tempFilePath });
    } catch (error) {
      console.warn(error);
    }
  },

  async submitSighting() {
    const note = this.data.sightingNote.trim();
    if (!note) {
      wx.showToast({ title: "请填写目击情况", icon: "none" });
      return;
    }
    wx.showLoading({ title: "提交中" });
    try {
      let image = "";
      if (this.data.sightingImage) {
        const upload = await wx.cloud.uploadFile({
          cloudPath: `sightings/${Date.now()}-${Math.random().toString(16).slice(2)}.jpg`,
          filePath: this.data.sightingImage,
        });
        image = upload.fileID;
      }
      await wx.cloud.callFunction({
        name: "addSighting",
        data: {
          animalId: this.data.id,
          note,
          location: this.data.animal.location,
          latitude: this.data.latitude,
          longitude: this.data.longitude,
          image,
        },
      });
      wx.showToast({ title: "已更新档案", icon: "success" });
      this.setData({ sightingNote: "", sightingImage: "" });
      await this.loadAnimal();
    } catch (error) {
      console.warn(error);
      wx.showToast({ title: "提交失败", icon: "none" });
    } finally {
      wx.hideLoading();
    }
  },

  goTasks() {
    wx.switchTab({ url: "/pages/tasks/tasks" });
  },

  backHome() {
    wx.switchTab({ url: "/pages/index/index" });
  },
});
