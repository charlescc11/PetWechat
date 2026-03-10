// pages/service-detail/service-detail.js
Page({
  data: {
    service: null
  },

  onLoad(options) {
    const { id } = options;
    const services = wx.getStorageSync('services') || [];
    const service = services.find(s => s.id === id);
    this.setData({ service });
  },

  contactService() {
    wx.showToast({ title: '功能开发中', icon: 'none' });
  }
});
