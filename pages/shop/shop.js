// pages/shop/shop.js
const app = getApp();

Page({
  data: {
    categories: ['全部', '食品', '玩具', '用品', '保健品'],
    activeCategory: 0,
    products: [],
    cartCount: 0,
    searchKeyword: ''
  },

  onShow() {
    this.loadProducts();
    this.updateCartCount();
  },

  onPullDownRefresh() {
    this.loadProducts();
    wx.stopPullDownRefresh();
  },

  loadProducts() {
    // 模拟商品数据
    const allProducts = [
      { id: '1', name: '皇家宠物狗粮', category: '食品', price: 268, image: '🥩' },
      { id: '2', name: '天然猫粮', category: '食品', price: 188, image: '🐟' },
      { id: '3', name: '宠物自动饮水机', category: '用品', price: 159, image: '💧' },
      { id: '4', name: '磨牙玩具球', category: '玩具', price: 29, image: '🎾' },
      { id: '5', name: '宠物牵引绳', category: '用品', price: 69, image: '🦮' },
      { id: '6', name: '钙片保健品', category: '保健品', price: 128, image: '💊' },
      { id: '7', name: '宠物爬架', category: '玩具', price: 399, image: '🏰' },
      { id: '8', name: '除臭消毒液', category: '保健品', price: 59, image: '🧴' }
    ];

    this.setData({ products: allProducts });
  },

  updateCartCount() {
    const cart = wx.getStorageSync('cart') || [];
    this.setData({ cartCount: cart.length });
  },

  onCategoryTap(e) {
    const { index } = e.currentTarget.dataset;
    this.setData({ activeCategory: index });
  },

  onSearch(e) {
    this.setData({ searchKeyword: e.detail.value });
  },

  goToProductDetail(e) {
    const { id } = e.currentTarget.dataset;
    wx.navigateTo({ url: `/pages/product-detail/product-detail?id=${id}` });
  },

  addToCart(e) {
    const { product } = e.currentTarget.dataset;
    let cart = wx.getStorageSync('cart') || [];
    
    cart.push(product);
    wx.setStorageSync('cart', cart);
    
    this.updateCartCount();
    wx.showToast({ title: '已加入购物车', icon: 'success' });
  }
});
