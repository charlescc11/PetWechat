// pages/index/index.js
const app = getApp();

Page({
  data: {
    userInfo: null,
    stats: {
      petCount: 0,
      serviceCount: 0,
      friendCount: 0
    },
    quickActions: [
      { id: 'add-pet', title: '添加宠物', icon: '🐾', path: '/pages/pet-add/pet-add' },
      { id: 'find-service', title: '找服务', icon: '🦮', path: '/pages/service/service' },
      { id: 'nearby-friends', title: '附近好友', icon: '📍', path: '/pages/nearby/nearby' },
      { id: 'shop', title: '逛商店', icon: '🛒', path: '/pages/shop/shop' }
    ],
    recentServices: []
  },

  onShow() {
    this.checkLogin();
    this.loadData();
  },

  checkLogin() {
    const userInfo = wx.getStorageSync('userInfo');
    this.setData({ userInfo });
  },

  loadData() {
    const pets = wx.getStorageSync('pets') || [];
    const services = wx.getStorageSync('services') || [];
    const friends = wx.getStorageSync('friends') || [];

    this.setData({
      stats: {
        petCount: pets.length,
        serviceCount: services.length,
        friendCount: friends.length
      },
      recentServices: services.slice(0, 3)
    });
  },

  onQuickAction(e) {
    const { path } = e.currentTarget.dataset;
    if (!this.data.userInfo) {
      wx.showToast({ title: '请先登录', icon: 'none' });
      wx.navigateTo({ url: '/pages/login/login' });
      return;
    }
    wx.navigateTo({ url: path });
  },

  goToLogin() {
    wx.navigateTo({ url: '/pages/login/login' });
  },

  goToPetDetail(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({ url: `/pages/pet-detail/pet-detail?id=${id}` });
  }
});
