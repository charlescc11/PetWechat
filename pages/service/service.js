// pages/service/service.js
const app = getApp();

Page({
  data: {
    services: [],
    userInfo: null,
    tabs: ['全部', '遛狗', '寄养'],
    activeTab: 0
  },

  on this.checkLogin();
Show() {
       this.loadServices();
  },

  onPullDownRefresh() {
    this.loadServices();
    wx.stopPullDownRefresh();
  },

  checkLogin() {
    const userInfo = wx.getStorageSync('userInfo');
    this.setData({ userInfo });
  },

  loadServices() {
    const services = wx.getStorageSync('services') || [];
    this.setData({ services });
  },

  onTabTap(e) {
    const { index } = e.currentTarget.dataset;
    this.setData({ activeTab: index });
  },

  goToServiceDetail(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({ url: `/pages/service-detail/service-detail?id=${id}` });
  },

  publishService() {
    if (!this.data.userInfo) {
      wx.showToast({ title: '请先登录', icon: 'none' });
      return;
    }

    wx.showModal({
      title: '发布服务',
      editable: true,
      placeholderText: '服务内容（如：专业遛狗服务）',
      success: (res) => {
        if (res.confirm && res.content) {
          this.showServiceTypeModal(res.content);
        }
      }
    });
  },

  showServiceTypeModal(content) {
    wx.showActionSheet({
      itemList: ['🦮 遛狗服务', '🏠 寄养服务'],
      success: (res) => {
        const type = res.tapIndex === 0 ? 'walk' : 'boarding';
        this.showPriceModal(content, type);
      }
    });
  },

  showPriceModal(content, type) {
    wx.showModal({
      title: '设置价格',
      editable: true,
      placeholderText: '每次服务价格（元）',
      success: (res) => {
        if (res.confirm && res.content) {
          const price = parseFloat(res.content);
          if (isNaN(price) || price <= 0) {
            wx.showToast({ title: '请输入有效价格', icon: 'none' });
            return;
          }
          this.createService(content, type, price);
        }
      }
    });
  },

  createService(title, type, price) {
    const userInfo = this.data.userInfo;
    const service = {
      id: app.generateId(),
      userId: userInfo.id,
      username: userInfo.nickname,
      type,
      title,
      price,
      description: '专业宠物服务，欢迎预约',
      createdAt: new Date().toISOString()
    };

    const services = wx.getStorageSync('services') || [];
    services.unshift(service);
    wx.setStorageSync('services', services);
    
    this.loadServices();
    wx.showToast({ title: '发布成功', icon: 'success' });
  }
});
