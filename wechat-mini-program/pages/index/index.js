const { fetchList } = require("../../utils/service");
const { formatRelativeTime } = require("../../utils/format");

const DEFAULT_REGION = {
  latitude: 30.27442,
  longitude: 120.15518,
};

Page({
  data: {
    loading: true,
    currentLocation: "杭州 · 西湖区",
    filter: "all",
    keyword: "",
    animals: [],
    displayAnimals: [],
    mapMarkers: [],
    latitude: DEFAULT_REGION.latitude,
    longitude: DEFAULT_REGION.longitude,
    mapScale: 14,
    selectedAnimalId: "",
    selectedAnimal: null,
    nearbyTasks: [],
    profile: null,
    metrics: {
      sightings: 0,
      openTasks: 0,
      doneTasks: 0,
      posts: 0,
    },
    filters: [
      { key: "all", label: "全部" },
      { key: "urgent", label: "紧急" },
      { key: "feeding", label: "投喂点" },
    ],
  },

  async onLoad() {
    await getApp().globalData.readyPromise;
    await this.loadLocation();
    await this.loadPage();
  },

  async onPullDownRefresh() {
    try {
      await this.loadPage();
    } finally {
      wx.stopPullDownRefresh();
    }
  },

  async loadPage() {
    wx.showLoading({ title: "加载中" });
    try {
      const [animals, tasks, posts, profile] = await Promise.all([
        fetchList("animals"),
        fetchList("tasks"),
        fetchList("posts"),
        this.loadProfile(),
      ]);

      const normalized = animals.map((item) => ({
        ...item,
        lastSeenLabel: item.lastSeen || formatRelativeTime(item.updatedAt),
      }));
      const selectedAnimalId = this.data.selectedAnimalId || (normalized[0] && normalized[0].id) || "";
      const displayAnimals = this.applyFilter(normalized, this.data.filter, this.data.keyword);
      const selectedAnimal = normalized.find((item) => item.id === selectedAnimalId) || null;
      this.setData({
        loading: false,
        animals: normalized,
        displayAnimals,
        mapMarkers: this.buildMarkers(displayAnimals, selectedAnimalId),
        selectedAnimalId,
        selectedAnimal,
        latitude: selectedAnimal ? selectedAnimal.latitude : this.data.latitude,
        longitude: selectedAnimal ? selectedAnimal.longitude : this.data.longitude,
        nearbyTasks: tasks,
        profile,
        metrics: {
          sightings: normalized.reduce((sum, item) => sum + (item.sightings || 0), 0),
          openTasks: tasks.filter((item) => item.status === "open").length,
          doneTasks: tasks.filter((item) => item.status === "done").length,
          posts: posts.length,
        },
      });
    } catch (error) {
      wx.showToast({ title: "加载失败", icon: "none" });
      console.warn(error);
    } finally {
      wx.hideLoading();
    }
  },

  async loadProfile() {
    const db = wx.cloud.database();
    const openid = getApp().globalData.openid;
    if (!openid) return null;
    const res = await db.collection("users").where({ openid }).get();
    return res.data[0] || null;
  },

  async loadLocation() {
    try {
      const location = await wx.getLocation({ type: "gcj02" });
      this.setData({
        currentLocation: "当前位置附近",
        latitude: location.latitude,
        longitude: location.longitude,
      });
    } catch (error) {
      console.warn("getLocation failed, fallback to default region", error);
      this.setData({
        currentLocation: "杭州 · 西湖区",
        latitude: DEFAULT_REGION.latitude,
        longitude: DEFAULT_REGION.longitude,
      });
    }
  },

  changeFilter(event) {
    const { key } = event.currentTarget.dataset;
    const displayAnimals = this.applyFilter(this.data.animals, key, this.data.keyword);
    const selectedAnimal =
      displayAnimals.find((item) => item.id === this.data.selectedAnimalId) || displayAnimals[0] || null;
    const selectedAnimalId = selectedAnimal ? selectedAnimal.id : "";
    this.setData({
      filter: key,
      displayAnimals,
      selectedAnimalId,
      selectedAnimal,
      latitude: selectedAnimal ? selectedAnimal.latitude : this.data.latitude,
      longitude: selectedAnimal ? selectedAnimal.longitude : this.data.longitude,
      mapMarkers: this.buildMarkers(displayAnimals, selectedAnimalId),
    });
  },

  updateKeyword(event) {
    const keyword = event.detail.value.trim();
    const displayAnimals = this.applyFilter(this.data.animals, this.data.filter, keyword);
    const selectedAnimal =
      displayAnimals.find((item) => item.id === this.data.selectedAnimalId) || displayAnimals[0] || null;
    const selectedAnimalId = selectedAnimal ? selectedAnimal.id : "";
    this.setData({
      keyword,
      displayAnimals,
      selectedAnimal,
      selectedAnimalId,
      latitude: selectedAnimal ? selectedAnimal.latitude : this.data.latitude,
      longitude: selectedAnimal ? selectedAnimal.longitude : this.data.longitude,
      mapMarkers: this.buildMarkers(displayAnimals, selectedAnimalId),
    });
  },

  clearKeyword() {
    const displayAnimals = this.applyFilter(this.data.animals, this.data.filter, "");
    const selectedAnimal =
      displayAnimals.find((item) => item.id === this.data.selectedAnimalId) || displayAnimals[0] || null;
    const selectedAnimalId = selectedAnimal ? selectedAnimal.id : "";
    this.setData({
      keyword: "",
      displayAnimals,
      selectedAnimal,
      selectedAnimalId,
      mapMarkers: this.buildMarkers(displayAnimals, selectedAnimalId),
    });
  },

  selectAnimal(event) {
    const { id } = event.currentTarget.dataset;
    this.pickAnimal(id);
  },

  onMarkerTap(event) {
    const marker = this.data.mapMarkers.find((item) => item.id === event.detail.markerId);
    if (marker) {
      this.pickAnimal(marker.animalId);
    }
  },

  pickAnimal(id) {
    const selectedAnimal = this.data.animals.find((item) => item.id === id) || null;
    this.setData({
      selectedAnimalId: id,
      selectedAnimal,
      latitude: selectedAnimal ? selectedAnimal.latitude : this.data.latitude,
      longitude: selectedAnimal ? selectedAnimal.longitude : this.data.longitude,
      mapMarkers: this.buildMarkers(this.data.displayAnimals, id),
    });
  },

  openDetail(event) {
    const { id } = event.currentTarget.dataset;
    wx.navigateTo({ url: `/pages/detail/detail?id=${id}` });
  },

  goPage(event) {
    const { page } = event.currentTarget.dataset;
    this.switchTabPage(page);
  },

  switchTabPage(page) {
    wx.switchTab({ url: `/pages/${page}/${page}` });
  },

  applyFilter(animals, filter, keyword = "") {
    let result = animals;
    if (filter === "urgent") {
      result = result.filter((item) => item.urgency === "urgent");
    }
    if (filter === "feeding") {
      result = result.filter((item) => item.tasks === 0 || item.urgency === "stable");
    }
    if (!keyword) return result;
    return result.filter((item) =>
      [item.name, item.trait, item.location, item.note, item.health]
        .filter(Boolean)
        .some((text) => text.includes(keyword))
    );
  },

  buildMarkers(animals, selectedAnimalId) {
    return animals.map((animal, index) => {
      const selected = animal.id === selectedAnimalId;
      return {
        id: index + 1,
        animalId: animal.id,
        latitude: animal.latitude || DEFAULT_REGION.latitude,
        longitude: animal.longitude || DEFAULT_REGION.longitude,
        iconPath: animal.urgency === "urgent" ? "/assets/pin-red.png" : "/assets/pin-amber.png",
        width: selected ? 34 : 28,
        height: selected ? 34 : 28,
        callout: {
          content: `${animal.name} · ${animal.status}`,
          color: selected ? "#0a0d0f" : "#f4efe6",
          fontSize: 12,
          borderRadius: 18,
          bgColor: selected ? "#f2ae4b" : "#11181c",
          padding: 8,
          display: selected ? "ALWAYS" : "BYCLICK",
        },
      };
    });
  },
});
