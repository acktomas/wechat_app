// 云函数入口文件 - 初始化运动类型数据
const cloud = require('wx-server-sdk')
const db = cloud.database()

cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})

// 云函数入口函数
exports.main = async (event, context) => {
  const { action } = event

  try {
    if (action === 'initExerciseTypes') {
      // 初始化运动类型数据
      const exerciseTypes = [
        {
          name: "举重",
          iconUrl: "/assets/CodeBubbyAssets/1_41/8.svg",
          imageUrl: "/assets/CodeBubbyAssets/1_41/46.png",
          type: "力量训练",
          avgCaloriesPerMin: 8,
          avgDurationMin: 20,
          avgDurationMax: 40,
          description: "增强肌肉力量,提高基础代谢",
          difficulty: "中等",
          isPublic: true,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          name: "跑步",
          iconUrl: "/assets/CodeBubbyAssets/1_41/35.svg",
          imageUrl: "",
          type: "有氧运动",
          avgCaloriesPerMin: 10,
          avgDurationMin: 15,
          avgDurationMax: 60,
          description: "提高心肺功能,燃烧脂肪",
          difficulty: "简单",
          isPublic: true,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          name: "瑜伽",
          iconUrl: "/assets/CodeBubbyAssets/1_41/34.svg",
          imageUrl: "",
          type: "柔韧性",
          avgCaloriesPerMin: 4,
          avgDurationMin: 30,
          avgDurationMax: 90,
          description: "增强柔韧性,缓解压力",
          difficulty: "简单",
          isPublic: true,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          name: "游泳",
          iconUrl: "/assets/CodeBubbyAssets/1_41/36.svg",
          imageUrl: "",
          type: "有氧运动",
          avgCaloriesPerMin: 11,
          avgDurationMin: 20,
          avgDurationMax: 60,
          description: "全身运动,提高心肺功能",
          difficulty: "中等",
          isPublic: true,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          name: "骑行",
          iconUrl: "/assets/CodeBubbyAssets/1_41/37.svg",
          imageUrl: "",
          type: "有氧运动",
          avgCaloriesPerMin: 9,
          avgDurationMin: 20,
          avgDurationMax: 120,
          description: "锻炼腿部肌肉,提高心肺功能",
          difficulty: "中等",
          isPublic: true,
          createdAt: new Date(),
          updatedAt: new Date()
        },
        {
          name: "HIIT",
          iconUrl: "/assets/CodeBubbyAssets/1_41/38.svg",
          imageUrl: "",
          type: "高强度训练",
          avgCaloriesPerMin: 15,
          avgDurationMin: 10,
          avgDurationMax: 30,
          description: "高强度间歇训练,快速燃烧脂肪",
          difficulty: "困难",
          isPublic: true,
          createdAt: new Date(),
          updatedAt: new Date()
        }
      ]

      // 检查是否已初始化
      const { data } = await db.collection('exercise_types').limit(1).get()

      if (data.length > 0) {
        return {
          success: false,
          message: '运动类型数据已存在,无需重复初始化'
        }
      }

      // 批量添加运动类型
      for (const exerciseType of exerciseTypes) {
        await db.collection('exercise_types').add({
          data: exerciseType
        })
      }

      return {
        success: true,
        message: `成功初始化 ${exerciseTypes.length} 个运动类型`,
        count: exerciseTypes.length
      }

    } else if (action === 'clearData') {
      // 清空所有数据(慎用)
      const collections = ['users', 'exercise_records', 'daily_stats', 'exercise_types', 'achievements']

      for (const collection of collections) {
        const { data } = await db.collection(collection).get()
        for (const doc of data) {
          await db.collection(collection).doc(doc._id).remove()
        }
      }

      return {
        success: true,
        message: '已清空所有数据'
      }
    }

    return {
      success: false,
      message: '未知的操作'
    }

  } catch (error) {
    console.error('初始化数据失败:', error)
    return {
      success: false,
      message: error.message || '初始化失败'
    }
  }
}
