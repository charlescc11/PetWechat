// pages/pet-add/pet-add.js
const app = getApp();

Page({
  data: {
    name: '',
    breed: '',
    age: '',
    weight: '',
    nailCycle: 14,
    furCycle: 30,
    bathCycle: 7,
    foodBrand: '',
    foodTimes: 2,
    vaccines: []
  },

  onInput(e) {
    const { field } = e.currentTarget.dataset;
    this.setData({ [field]: e.detail.value });
  },

  onSliderChange(e) {
    const { field } = e.currentTarget.dataset;
    this.setData({ [field]: e.detail.value });
  },

  addVaccine() {
    const vaccines = this.data.vaccines;
    vaccines.push({ name: '', date: '' });
    this.setData({ vaccines });
  },

  onVaccineInput(e) {
    const { index, field } = e.currentTarget.dataset;
    const vaccines = this.data.vaccines;
    vaccines[index][field] = e.detail.value;
    this.setData({ vaccines });
  },

  removeVaccine(e) {
    const { index } = e.currentTarget.dataset;
    const vaccines = this.data.vaccines;
    vaccines.splice(index, 1);
    this.setData({ vaccines });
  },

  save() {
    const { name, breed, age, weight, nailCycle, furCycle, bathCycle, foodBrand, foodTimes, vaccines } = this.data;

    if (!name) {
      wx.showToast({ title: '请输入宠物名字', icon: 'none' });
      return;
    }

    const userInfo = wx.getStorageSync('userInfo');
    if (!userInfo) {
      wx.showToast({ title: '请先登录', icon: 'none' });
      return;
    }

    const pet = {
      id: app.generateId(),
      userId: userInfo.id,
      name,
      breed,
      age,
      weight,
      nailCycle,
      furCycle,
      bathCycle,
      food: { brand: foodBrand, times: foodTimes },
      vaccines,
      createdAt: new Date().toISOString()
    };

    const pets = wx.getStorageSync('pets') || [];
    pets.push(pet);
    wx.setStorageSync('pets', pets);

    wx.showToast({ title: '添加成功', icon: 'success' });
    setTimeout(() => {
      wx.navigateBack();
    }, 1000);
  }
});
