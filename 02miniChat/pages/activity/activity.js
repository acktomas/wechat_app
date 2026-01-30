// pages/activity/activity.js
Page({
  data: {
    currentFilter: 'weekly'
  },

  onLoad(options) {
    console.log('Activity页面加载')
    this.getTabBar().setData({
      active: 1
    })
  },

  onShow() {
    console.log('Activity页面显示')
    this.getTabBar().setData({
      active: 1
    })
  }
})
