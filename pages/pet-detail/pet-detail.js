// pages/pet-detail/pet-detail.js
const app = getApp();

Page({
  data: {
    pet: null
  },

  onLoad(options) {
    const { id } = options;
    const pets = wx.getStorageSync('pets') || [];
    const pet = pets.find(p => p.id === id);
    this.setData({ pet });
  },

  onPullDownRefresh() {
    this.onLoad({ id: this.data.pet.id });
    wx.stopPullDownRefresh();
  }
});
