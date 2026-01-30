// pages/index/index.js
const app = getApp()
const { getDailyStats, getExerciseTypes } = require('../../utils/database.js')

Page({
  data: {
    currentDate: 23,
    activeIndex: 0,
    todayStats: {
      points: 5615,
      targetPoints: 7699,
      steps: 5615,
      targetSteps: 7699,
      calories: 5615,
      targetCalories: 7699,
      completionRate: 70
    },
    exerciseList: [
      {
        name: '举重',
        calories: 200,
        duration: '20-40分钟',
        progress: 69,
        iconUrl: '/assets/CodeBubbyAssets/1_41/8.svg',
        imageUrl: '/assets/CodeBubbyAssets/1_41/46.png'
      }
    ]
  },

  onLoad(options) {
    console.log('首页加载')
    this.getTabBar().setData({
      active: 0
    })
    this.loadTodayStats()
    this.loadExerciseTypes()
  },

  onShow() {
    console.log('首页显示')
    this.getTabBar().setData({
      active: 0
    })
  },

  /**
   * 加载今日统计数据
   */
  async loadTodayStats() {
    const result = await getDailyStats()
    if (result.success && result.data) {
      const stats = result.data
      this.setData({
        todayStats: {
          points: stats.points || 0,
          targetPoints: stats.targetPoints || 7699,
          steps: stats.steps || 0,
          targetSteps: stats.targetSteps || 7699,
          calories: stats.calories || 0,
          targetCalories: stats.targetCalories || 7699,
          completionRate: stats.completionRate || 0
        }
      })
    }
  },

  /**
   * 加载运动项目列表
   */
  async loadExerciseTypes() {
    const result = await getExerciseTypes()
    if (result.success && result.data) {
      const exerciseList = result.data.map(item => ({
        name: item.name,
        calories: item.avgCaloriesPerMin * 20, // 假设20分钟
        duration: `${item.avgDurationMin}-${item.avgDurationMax}分钟`,
        progress: 0,
        iconUrl: item.iconUrl,
        imageUrl: item.imageUrl
      }))
      this.setData({ exerciseList })
    }
  },

  /**
   * 处理日期选择
   */
  handleDateSelect(e) {
    const index = e.currentTarget.dataset.index
    this.setData({ activeIndex: index })
  }
})
