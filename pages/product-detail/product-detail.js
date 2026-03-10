// pages/product-detail/product-detail.js
Page({
  data: {
    product: null,
    quantity: 1
  },

  onLoad(options) {
    const { id } = options;
    // 模拟商品数据
    const allProducts = [
      { id: '1', name: '皇家宠物狗粮', category: '食品', price: 268, image: '🥩', desc: '高品质天然狗粮，营养均衡，适合各年龄段狗狗' },
      { id: '2', name: '天然猫粮', category: '食品', price: 188, image: '🐟', desc: '新鲜鱼肉制作，富含蛋白质，易消化' },
      { id: '3', name: '宠物自动饮水机', category: '用品', price: 159, image: '💧', desc: '循环过滤，保持水质清新，容量2L' },
      { id: '4', name: '磨牙玩具球', category: '玩具', price: 29, image: '🎾', desc: '安全材质，耐咬耐磨，互动训练好帮手' },
      { id: '5', name: '宠物牵引绳', category: '用品', price: 69, image: '🦮', desc: '加粗尼龙，牢固耐用，反光设计' },
      { id: '6', name: '钙片保健品', category: '保健品', price: 128, image: '💊', desc: '补充钙质，强健骨骼，改善毛发' },
      { id: '7', name: '宠物爬架', category: '玩具', price: 399, image: '🏰', desc: '多层设计，猫咪游乐场，节省空间' },
      { id: '8', name: '除臭消毒液', category: '保健品', price: 59, image: '🧴', desc: '快速除臭，抗菌杀毒，安全无刺激' }
    ];
    
    const product = allProducts.find(p => p.id === id);
    this.setData({ product });
  },

  onQuantityMinus() {
    if (this.data.quantity > 1) {
      this.setData({ quantity: this.data.quantity - 1 });
    }
  },

  onQuantityPlus() {
    this.setData({ quantity: this.data.quantity + 1 });
  },

  addToCart() {
    const { product, quantity } = this.data;
    let cart = wx.getStorageSync('cart') || [];
    
    for (let i = 0; i < quantity; i++) {
      cart.push(product);
    }
    
    wx.setStorageSync('cart', cart);
    wx.showToast({ title: '已加入购物车', icon: 'success' });
  }
});
