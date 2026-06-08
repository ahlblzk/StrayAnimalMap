const { fetchList } = require("../../utils/service");

Page({
  data: {
    posts: [],
    displayPosts: [],
    filter: "all",
    filters: [
      { key: "all", label: "全部" },
      { key: "投喂点", label: "投喂点" },
      { key: "领养", label: "领养" },
      { key: "线索", label: "线索" },
      { key: "任务", label: "任务" },
      { key: "回执", label: "回执" },
      { key: "目击", label: "目击" },
    ],
  },

  async onLoad() {
    await getApp().globalData.readyPromise;
    await this.loadFeed();
  },

  async onPullDownRefresh() {
    try {
      await this.loadFeed();
    } finally {
      wx.stopPullDownRefresh();
    }
  },

  async loadFeed() {
    const posts = await fetchList("posts");
    this.setData({
      posts,
      displayPosts: this.applyFilter(posts, this.data.filter),
    });
  },

  changeFilter(event) {
    const { key } = event.currentTarget.dataset;
    this.setData({
      filter: key,
      displayPosts: this.applyFilter(this.data.posts, key),
    });
  },

  applyFilter(posts, filter) {
    if (filter === "all") return posts;
    return posts.filter((post) => post.kind === filter);
  },

  openAnimal(event) {
    const { id } = event.currentTarget.dataset;
    if (id) {
      wx.navigateTo({ url: `/pages/detail/detail?id=${id}` });
    }
  },

  backHome() {
    wx.switchTab({ url: "/pages/index/index" });
  },
});
