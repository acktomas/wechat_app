// CloudBase 数据库工具函数
const db = wx.cloud.database()

/**
 * 初始化用户数据
 * @param {Object} userInfo 用户信息
 */
async function initUser(userInfo = {}) {
  try {
    const { result: { openId } } = await wx.cloud.callFunction({
      name: 'login'
    })

    // 检查用户是否已存在
    const { data } = await db.collection('users').where({
      _openid: openId
    }).get()

    if (data.length === 0) {
      // 创建新用户
      await db.collection('users').add({
        data: {
          _openid: openId,
          nickname: userInfo.nickname || '',
          avatarUrl: userInfo.avatarUrl || '',
          level: 1,
          points: 0,
          totalWorkouts: 0,
          totalHours: 0,
          totalExercises: 0,
          createdAt: new Date(),
          updatedAt: new Date()
        }
      })
    }

    return { success: true, openid: openId }
  } catch (error) {
    console.error('初始化用户失败:', error)
    return { success: false, error }
  }
}

/**
 * 获取用户信息
 */
async function getUserInfo() {
  try {
    const { data } = await db.collection('users').limit(1).get()

    if (data.length === 0) {
      return { success: false, error: '用户不存在' }
    }

    return { success: true, data: data[0] }
  } catch (error) {
    console.error('获取用户信息失败:', error)
    return { success: false, error }
  }
}

/**
 * 保存每日运动统计
 * @param {Object} stats 统计数据
 */
async function saveDailyStats(stats) {
  try {
    const { data } = await db.collection('daily_stats')
      .where({
        statDate: stats.statDate
      })
      .get()

    if (data.length > 0) {
      // 更新现有记录
      await db.collection('daily_stats').doc(data[0]._id).update({
        data: {
          ...stats,
          updatedAt: new Date()
        }
      })
    } else {
      // 创建新记录
      await db.collection('daily_stats').add({
        data: {
          ...stats,
          createdAt: new Date(),
          updatedAt: new Date()
        }
      })
    }

    return { success: true }
  } catch (error) {
    console.error('保存每日统计失败:', error)
    return { success: false, error }
  }
}

/**
 * 获取每日统计
 * @param {Date} date 日期
 */
async function getDailyStats(date = new Date()) {
  try {
    const startDate = new Date(date)
    startDate.setHours(0, 0, 0, 0)
    const endDate = new Date(date)
    endDate.setHours(23, 59, 59, 999)

    const { data } = await db.collection('daily_stats')
      .where({
        statDate: db.command.gte(startDate).and(db.command.lte(endDate))
      })
      .get()

    if (data.length === 0) {
      return { success: true, data: null }
    }

    return { success: true, data: data[0] }
  } catch (error) {
    console.error('获取每日统计失败:', error)
    return { success: false, error }
  }
}

/**
 * 获取周期统计数据(日/周/月)
 * @param {String} period 周期类型: 'daily'|'weekly'|'monthly'
 * @param {Number} days 天数
 */
async function getPeriodStats(period = 'weekly', days = 7) {
  try {
    const endDate = new Date()
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - days)

    const { data } = await db.collection('daily_stats')
      .where({
        statDate: db.command.gte(startDate).and(db.command.lte(endDate))
      })
      .orderBy('statDate', 'asc')
      .get()

    // 计算总和
    const totals = data.reduce((acc, item) => {
      return {
        points: acc.points + (item.points || 0),
        steps: acc.steps + (item.steps || 0),
        calories: acc.calories + (item.calories || 0),
        workoutCount: acc.workoutCount + (item.workoutCount || 0)
      }
    }, { points: 0, steps: 0, calories: 0, workoutCount: 0 })

    return { success: true, data, totals }
  } catch (error) {
    console.error('获取周期统计失败:', error)
    return { success: false, error }
  }
}

/**
 * 添加运动记录
 * @param {Object} record 运动记录
 */
async function addExerciseRecord(record) {
  try {
    const result = await db.collection('exercise_records').add({
      data: {
        ...record,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    })

    return { success: true, _id: result._id }
  } catch (error) {
    console.error('添加运动记录失败:', error)
    return { success: false, error }
  }
}

/**
 * 获取运动记录列表
 * @param {Object} options 查询选项
 */
async function getExerciseRecords(options = {}) {
  try {
    const { limit = 20, skip = 0, orderBy = 'recordDate', order = 'desc' } = options

    const { data } = await db.collection('exercise_records')
      .orderBy(orderBy, order)
      .limit(limit)
      .skip(skip)
      .get()

    return { success: true, data }
  } catch (error) {
    console.error('获取运动记录失败:', error)
    return { success: false, error }
  }
}

/**
 * 获取运动类型列表
 * @param {String} type 运动类型
 */
async function getExerciseTypes(type = '') {
  try {
    let query = db.collection('exercise_types').where({
      isPublic: true
    })

    if (type) {
      query = query.where({ type })
    }

    const { data } = await query.get()
    return { success: true, data }
  } catch (error) {
    console.error('获取运动类型失败:', error)
    return { success: false, error }
  }
}

/**
 * 添加成就
 * @param {Object} achievement 成就数据
 */
async function addAchievement(achievement) {
  try {
    await db.collection('achievements').add({
      data: {
        ...achievement,
        createdAt: new Date()
      }
    })

    return { success: true }
  } catch (error) {
    console.error('添加成就失败:', error)
    return { success: false, error }
  }
}

/**
 * 获取今日成就
 */
async function getTodayAchievements() {
  try {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    const { data } = await db.collection('achievements')
      .where({
        achievedDate: db.command.gte(today).and(db.command.lt(tomorrow)),
        isDaily: true
      })
      .get()

    return { success: true, data }
  } catch (error) {
    console.error('获取今日成就失败:', error)
    return { success: false, error }
  }
}

module.exports = {
  initUser,
  getUserInfo,
  saveDailyStats,
  getDailyStats,
  getPeriodStats,
  addExerciseRecord,
  getExerciseRecords,
  getExerciseTypes,
  addAchievement,
  getTodayAchievements
}
