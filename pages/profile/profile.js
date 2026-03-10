// pages/profile/profile.js
const app = getApp();

Page({
  data: {
    userInfo: null,
    menuItems: [
      { id: 'orders', icon: '📋', title: '我的订单', path: '' },
      { id: 'services', icon: '🦮', title: '我的服务', path: '' },
      { id: 'pets', icon: '🐾', title: '我的宠物', path: '/pages/pets/pets' },
      { id: 'cart', icon: '🛒', title: '购物车', path: '' },
      { id: 'favorites', icon: '❤️', title: '收藏', path: '' },
      { id: 'settings', icon: '⚙️', title: '设置', path: '' }
    ]
  },

  onShow() {
    this.checkLogin();
  },

  onPullDownRefresh() {
    this.checkLogin();
    wx.stopPullDownRefresh();
  },

  checkLogin() {
    const userInfo = wx.getStorageSync('userInfo');
    this.setData({ userInfo });
  },

  goToLogin() {
    wx.navigateTo({ url: '/pages/login/login' });
  },

  onMenuTap(e) {
    const { path } = e.currentTarget.dataset;
    if (!this.data.userInfo) {
      wx.showToast({ title: '请先登录', icon: 'none' });
      return;
    }
    if (path) {
      wx.navigateTo({ url: path });
    } else {
      wx.showToast({ title: '功能开发中', icon: 'none' });
    }
  },

  logout() {
    wx.showModal({
      title: '确认退出',
      content: '确定要退出登录吗？',
      success: (res) => {
        if (res.confirm) {
          app.logout();
          this.checkLogin();
          wx.showToast({ title: '已退出', icon: 'success' });
        }
      }
    });
  }
});
