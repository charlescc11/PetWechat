// pages/pets/pets.js
const app = getApp();

Page({
  data: {
    pets: [],
    userInfo: null
  },

  onShow() {
    this.checkLogin();
    this.loadPets();
  },

  onPullDownRefresh() {
    this.loadPets();
    wx.stopPullDownRefresh();
  },

  checkLogin() {
    const userInfo = wx.getStorageSync('userInfo');
    this.setData({ userInfo });
  },

  loadPets() {
    if (!this.data.userInfo) {
      this.setData({ pets: [] });
      return;
    }

    const allPets = wx.getStorageSync('pets') || [];
    const userPets = allPets.filter(p => p.userId === this.data.userInfo.id);
    this.setData({ pets: userPets });
  },

  goToAddPet() {
    if (!this.data.userInfo) {
      wx.showToast({ title: '请先登录', icon: 'none' });
      return;
    }
    wx.navigateTo({ url: '/pages/pet-add/pet-add' });
  },

  goToPetDetail(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({ url: `/pages/pet-detail/pet-detail?id=${id}` });
  },

  deletePet(e) {
    const { id } = e.currentTarget.dataset;
    const that = this;
    
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这只宠物吗？',
      success(res) {
        if (res.confirm) {
          const pets = wx.getStorageSync('pets') || [];
          const newPets = pets.filter(p => p.id !== id);
          wx.setStorageSync('pets', newPets);
          that.loadPets();
          wx.showToast({ title: '已删除', icon: 'success' });
        }
      }
    });
  }
});
