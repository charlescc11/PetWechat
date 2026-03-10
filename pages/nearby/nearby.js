// pages/nearby/nearby.js
const app = getApp();

Page({
  data: {
    friends: [],
    userInfo: null,
    mapHeight: 400
  },

  onShow() {
    this.checkLogin();
    this.loadFriends();
  },

  onPullDownRefresh() {
    this.loadFriends();
    wx.stopPullDownRefresh();
  },

  checkLogin() {
    const userInfo = wx.getStorageSync('userInfo');
    this.setData({ userInfo });
  },

  loadFriends() {
    const friends = wx.getStorageSync('friends') || [];
    this.setData({ friends });
  },

  addFriend() {
    if (!this.data.userInfo) {
      wx.showToast({ title: '请先登录', icon: 'none' });
      return;
    }

    wx.showModal({
      title: '添加好友',
      editable: true,
      placeholderText: '输入好友昵称',
      success: (res) => {
        if (res.confirm && res.content) {
          this.createFriend(res.content);
        }
      }
    });
  },

  createFriend(nickname) {
    const friend = {
      id: app.generateId(),
      nickname,
      status: 'online',
      lastLocation: '附近',
      pets: []
    };

    const friends = wx.getStorageSync('friends') || [];
    friends.push(friend);
    wx.setStorageSync('friends', friends);

    this.loadFriends();
    wx.showToast({ title: '添加成功', icon: 'success' });
  },

  viewOnMap() {
    wx.showToast({ title: '地图功能开发中', icon: 'none' });
  }
});
