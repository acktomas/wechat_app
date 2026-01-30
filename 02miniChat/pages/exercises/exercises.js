// pages/exercises/exercises.js
Page({
  data: {
    currentFilter: 'weekly'
  },

  onLoad(options) {
    console.log('Exercises页面加载')
    this.getTabBar().setData({
      active: 2
    })
  },

  onShow() {
    console.log('Exercises页面显示')
    this.getTabBar().setData({
      active: 2
    })
  }
})
