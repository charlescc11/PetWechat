// pages/login/login.js
const app = getApp();

Page({
  data: {
    isRegister: false,
    username: '',
    password: '',
    nickname: '',
    phone: ''
  },

  onInput(e) {
    const { field } = e.currentTarget.dataset;
    this.setData({ [field]: e.detail.value });
  },

  toggleMode() {
    this.setData({ isRegister: !this.data.isRegister });
  },

  submit() {
    const { isRegister, username, password, nickname, phone } = this.data;

    if (!username || !password) {
      wx.showToast({ title: '请填写完整', icon: 'none' });
      return;
    }

    if (isRegister && !nickname) {
      wx.showToast({ title: '请填写昵称', icon: 'none' });
      return;
    }

    const users = wx.getStorageSync('users') || [];

    if (isRegister) {
      // 注册
      const existingUser = users.find(u => u.username === username);
      if (existingUser) {
        wx.showToast({ title: '用户名已存在', icon: 'none' });
        return;
      }

      const newUser = {
        id: app.generateId(),
        username,
        password,
        nickname,
        phone,
        createdAt: new Date().toISOString()
      };

      users.push(newUser);
      wx.setStorageSync('users', users);

      wx.showToast({ title: '注册成功', icon: 'success' });
      this.setData({ isRegister: false });
    } else {
      // 登录
      const user = users.find(u => u.username === username && u.password === password);
      if (!user) {
        wx.showToast({ title: '用户名或密码错误', icon: 'none' });
        return;
      }

      app.login(user);
      wx.showToast({ title: '登录成功', icon: 'success' });
      
      setTimeout(() => {
        wx.navigateBack();
      }, 1000);
    }
  }
});
