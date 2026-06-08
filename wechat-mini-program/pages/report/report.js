Page({
  data: {
    typeIndex: 0,
    types: ["猫", "狗", "其他"],
    urgencyIndex: 0,
    urgencies: ["待确认", "紧急"],
    trait: "",
    location: "",
    note: "",
    image: "",
    latitude: 30.27442,
    longitude: 120.15518,
    locationStatus: "正在获取当前位置",
    uploading: false,
  },

  async onLoad() {
    await getApp().globalData.readyPromise;
    await this.loadLocation();
  },

  async loadLocation() {
    try {
      const location = await wx.getLocation({ type: "gcj02" });
      this.setData({
        latitude: location.latitude,
        longitude: location.longitude,
        locationStatus: "已使用当前位置",
      });
    } catch (error) {
      console.warn("getLocation failed", error);
      this.setData({ locationStatus: "未授权定位，使用默认城市中心点" });
    }
  },

  chooseType(event) {
    this.setData({ typeIndex: Number(event.detail.value) });
  },

  chooseUrgency(event) {
    this.setData({ urgencyIndex: Number(event.detail.value) });
  },

  updateField(event) {
    const { field } = event.currentTarget.dataset;
    this.setData({ [field]: event.detail.value });
  },

  async chooseImage() {
    try {
      const result = await wx.chooseMedia({
        count: 1,
        mediaType: ["image"],
        sourceType: ["album", "camera"],
      });
      this.setData({ image: result.tempFiles[0].tempFilePath });
    } catch (error) {
      console.warn(error);
    }
  },

  async submit() {
    const { types, urgencies, typeIndex, urgencyIndex, trait, location, note, image } = this.data;
    if (!trait || !location || !note) {
      wx.showToast({ title: "请补全信息", icon: "none" });
      return;
    }
    wx.showLoading({ title: "提交中" });
    try {
      let cloudImage = "";
      if (image) {
        const upload = await wx.cloud.uploadFile({
          cloudPath: `reports/${Date.now()}-${Math.random().toString(16).slice(2)}.jpg`,
          filePath: image,
        });
        cloudImage = upload.fileID;
      }

      await wx.cloud.callFunction({
        name: "reportAnimal",
        data: {
          type: types[typeIndex],
          urgency: urgencyIndex === 1 ? "urgent" : "normal",
          trait,
          location,
          note,
          image: cloudImage,
          latitude: this.data.latitude,
          longitude: this.data.longitude,
          top: 36 + Math.round(Math.random() * 26),
          left: 24 + Math.round(Math.random() * 42),
        },
      });
      wx.showToast({ title: "线索已发布", icon: "success" });
      setTimeout(() => {
        wx.switchTab({ url: "/pages/index/index" });
      }, 800);
    } catch (error) {
      console.warn(error);
      wx.showToast({ title: "提交失败", icon: "none" });
    } finally {
      wx.hideLoading();
    }
  },

  backHome() {
    wx.switchTab({ url: "/pages/index/index" });
  },
});
