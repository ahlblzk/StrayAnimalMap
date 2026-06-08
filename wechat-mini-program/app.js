const cloudConfig = require("./config/cloud");

App({
  globalData: {
    openid: "",
    userProfile: null,
    readyPromise: Promise.resolve(),
  },

  onLaunch() {
    if (wx.cloud) {
      wx.cloud.init({
        env: cloudConfig.envId || wx.cloud.DYNAMIC_CURRENT_ENV,
        traceUser: true,
      });
    }
    this.globalData.readyPromise = this.bootstrap();
  },

  async bootstrap() {
    try {
      const loginResult = await wx.cloud.callFunction({ name: "login" });
      this.globalData.openid = loginResult.result.openid;
      await wx.cloud.callFunction({ name: "initData" });
      await this.ensureUserProfile();
    } catch (error) {
      console.warn("bootstrap failed", error);
    }
  },

  async ensureUserProfile() {
    const db = wx.cloud.database();
    const { openid } = this.globalData;
    if (!openid) return null;

    const res = await db.collection("users").where({ openid }).get();
    if (res.data.length) {
      this.globalData.userProfile = res.data[0];
      return res.data[0];
    }

    const profile = {
      openid,
      nickname: "林夏",
      avatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=240&q=80",
      city: "杭州 · 西湖区",
      verified: true,
      follows: [],
      stats: {
        sightingCount: 0,
        acceptedTasks: 0,
        completedTasks: 0,
        publishedReports: 0,
      },
      createdAt: db.serverDate(),
      updatedAt: db.serverDate(),
    };

    await db.collection("users").add({ data: profile });
    this.globalData.userProfile = profile;
    return profile;
  },
});
