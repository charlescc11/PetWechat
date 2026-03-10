// app.js
App({
  globalData: {
    userInfo: null,
    userId: null,
    pets: [],
    cart: [],
    services: [],
    friends: []
  },

  onLaunch() {
    // 检查登录状态
    this.checkLoginStatus();
  },

  checkLoginStatus() {
    const userInfo = wx.getStorageSync('userInfo');
    if (userInfo) {
      this.globalData.userInfo = userInfo;
      this.globalData.userId = userInfo.id;
      this.loadUserData();
    }
  },

  loadUserData() {
    // 加载宠物数据
    const pets = wx.getStorageSync('pets') || [];
    this.globalData.pets = pets;

    // 加载购物车
    const cart = wx.getStorageSync('cart') || [];
    this.globalData.cart = cart;

    // 加载服务
    const services = wx.getStorageSync('services') || [];
    this.globalData.services = services;

    // 加载好友
    const friends = wx.getStorageSync('friends') || [];
    this.globalData.friends = friends;
  },

  login(userInfo) {
    this.globalData.userInfo = userInfo;
    this.globalData.userId = userInfo.id;
    wx.setStorageSync('userInfo', userInfo);
    this.loadUserData();
  },

  logout() {
    this.globalData.userInfo = null;
    this.globalData.userId = null;
    wx.removeStorageSync('userInfo');
  },

  // 生成唯一ID
  generateId() {
    return 'id_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }
});
