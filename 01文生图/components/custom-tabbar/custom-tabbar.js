Component({
  properties: {
    activeTab: {
      type: String,
      value: 'home'
    }
  },

  methods: {
    switchTab(e) {
      const tab = e.currentTarget.dataset.tab;
      if (tab === this.properties.activeTab) {
        return;
      }
      
      wx.redirectTo({
        url: `/pages/${tab}/${tab}`,
        fail: (err) => {
          console.error('页面跳转失败:', err);
        }
      });
    }
  }
})