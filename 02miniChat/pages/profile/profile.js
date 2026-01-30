// pages/profile/profile.js
const { getUserInfo, getTodayAchievements } = require('../../utils/database.js')

Page({
  data: {
    userInfo: {
      nickname: 'DuozhuaMiao',
      points: 5432,
      totalWorkouts: 156,
      totalHours: 892,
      totalExercises: 45
    },
    todayAchievement: null
  },

  onLoad(options) {
    console.log('个人中心加载')
    this.getTabBar().setData({
      active: 3
    })
    this.loadUserData()
  },

  onShow() {
    console.log('个人中心显示')
    this.getTabBar().setData({
      active: 3
    })
  },

  /**
   * 加载用户数据
   */
  async loadUserData() {
    const result = await getUserInfo()
    if (result.success && result.data) {
      this.setData({
        userInfo: {
          nickname: result.data.nickname || '用户',
          points: result.data.points || 0,
          totalWorkouts: result.data.totalWorkouts || 0,
          totalHours: result.data.totalHours || 0,
          totalExercises: result.data.totalExercises || 0
        }
      })
    }

    // 加载今日成就
    const achievementResult = await getTodayAchievements()
    if (achievementResult.success && achievementResult.data.length > 0) {
      this.setData({
        todayAchievement: achievementResult.data[0]
      })
    }
  },

  /**
   * 处理个人信息点击
   */
  handleUserInfo() {
    wx.showToast({
      title: '个人信息功能开发中',
      icon: 'none'
    })
  },

  /**
   * 处理设置点击
   */
  handleSettings() {
    wx.showToast({
      title: '设置功能开发中',
      icon: 'none'
    })
  },

  /**
   * 处理帮助与支持点击
   */
  handleHelp() {
    wx.showToast({
      title: '帮助功能开发中',
      icon: 'none'
    })
  }
})
