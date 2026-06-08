const { fetchOne, fetchList } = require("../../utils/service");

Page({
  data: {
    profile: {
      avatar: "",
      nickname: "",
      city: "",
      verified: false,
      follows: [],
    },
    impact: {
      sightingCount: 0,
      acceptedTasks: 0,
      completedTasks: 0,
      publishedReports: 0,
    },
    followedAnimals: [],
  },

  async onLoad() {
    await getApp().globalData.readyPromise;
    await this.loadProfile();
  },

  async onShow() {
    await this.loadProfile();
  },

  async loadProfile() {
    const openid = getApp().globalData.openid;
    if (!openid) return;
    const profile = await fetchOne("users", { openid });
    if (!profile) return;
    const followedAnimals = profile.follows && profile.follows.length
      ? (await fetchList("animals")).filter((animal) => profile.follows.includes(animal.id))
      : [];
    this.setData({
      profile,
      impact: profile.stats || this.data.impact,
      followedAnimals,
    });
  },

  openDetail(event) {
    const { id } = event.currentTarget.dataset;
    wx.navigateTo({ url: `/pages/detail/detail?id=${id}` });
  },

  backHome() {
    wx.switchTab({ url: "/pages/index/index" });
  },
});
