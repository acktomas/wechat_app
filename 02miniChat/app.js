App({
  onLaunch() {
    console.log('小程序启动')
    // 初始化云开发
    wx.cloud.init({
      env: 'feynman-assistant-7edy9h922067e6',
      traceUser: true
    })
  },
  globalData: {
    userInfo: null
  }
})
