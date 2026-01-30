# CloudBase 数据库结构说明

## 集合列表

### 1. users - 用户集合
存储用户基本信息和统计数据

**字段说明:**
```javascript
{
  _id: String,                    // 主键
  _openid: String,                 // 用户唯一标识(自动获取)
  nickname: String,                // 昵称
  avatarUrl: String,               // 头像URL
  level: Number,                   // 用户等级
  points: Number,                  // 总积分
  totalWorkouts: Number,           // 总锻炼次数
  totalHours: Number,              // 总锻炼时长(小时)
  totalExercises: Number,          // 完成的运动项目数
  createdAt: Date,                 // 创建时间
  updatedAt: Date                  // 更新时间
}
```

**索引:**
- `_openid` 唯一索引

---

### 2. exercise_records - 运动记录集合
存储用户的运动记录

**字段说明:**
```javascript
{
  _id: String,                     // 主键
  _openid: String,                 // 用户唯一标识
  exerciseId: String,              // 运动项目ID
  exerciseName: String,            // 运动项目名称
  type: String,                    // 运动类型(如: 力量训练、有氧运动)
  calories: Number,                // 消耗卡路里
  duration: Number,                // 运动时长(分钟)
  progress: Number,                // 完成进度(0-100)
  recordDate: Date,                 // 运动日期
  createdAt: Date,                 // 创建时间
  updatedAt: Date                  // 更新时间
}
```

**索引:**
- `_openid` 索引
- `recordDate` 索引
- `_openid + recordDate` 复合索引

---

### 3. daily_stats - 每日统计集合
存储用户每日的运动数据统计

**字段说明:**
```javascript
{
  _id: String,                     // 主键
  _openid: String,                 // 用户唯一标识
  statDate: Date,                  // 统计日期
  points: Number,                  // 当日获得积分
  steps: Number,                   // 当日步数
  calories: Number,                // 当日消耗卡路里
  targetPoints: Number,            // 目标积分
  targetSteps: Number,             // 目标步数
  targetCalories: Number,          // 目标卡路里
  completionRate: Number,          // 完成率(0-100)
  workoutCount: Number,            // 当日锻炼次数
  createdAt: Date,                 // 创建时间
  updatedAt: Date                  // 更新时间
}
```

**索引:**
- `_openid` 索引
- `statDate` 索引
- `_openid + statDate` 复合唯一索引

---

### 4. exercise_types - 运动类型集合
存储可用的运动项目类型

**字段说明:**
```javascript
{
  _id: String,                     // 主键
  name: String,                    // 运动项目名称
  iconUrl: String,                 // 图标URL
  imageUrl: String,                // 展示图片URL
  type: String,                    // 运动类型(如: 力量训练、有氧运动)
  avgCaloriesPerMin: Number,       // 平均每分钟消耗卡路里
  avgDurationMin: Number,          // 平均运动时长(分钟)
  avgDurationMax: Number,          // 最长运动时长(分钟)
  description: String,             // 描述
  difficulty: String,              // 难度级别(简单/中等/困难)
  isPublic: Boolean,               // 是否公开
  createdAt: Date,                 // 创建时间
  updatedAt: Date                  // 更新时间
}
```

**索引:**
- `type` 索引
- `isPublic` 索引

---

### 5. achievements - 成就集合
存储用户的成就记录

**字段说明:**
```javascript
{
  _id: String,                     // 主键
  _openid: String,                 // 用户唯一标识
  title: String,                   // 成就标题
  description: String,            // 成就描述
  iconUrl: String,                 // 成就图标
  type: String,                    // 成就类型(如: 每日目标、累计锻炼)
  points: Number,                  // 获得积分
  achievedDate: Date,              // 获得成就日期
  isDaily: Boolean,                // 是否为每日成就
  createdAt: Date,                 // 创建时间
}
```

**索引:**
- `_openid` 索引
- `achievedDate` 索引
- `_openid + achievedDate` 复合索引

---

## 数据库权限规则

### 基本规则
- 所有集合必须包含 `_openid` 字段用于用户隔离
- 用户只能读写自己的数据(通过 `_openid` 过滤)
- 运动类型集合(exercise_types)的公开数据可以公开读取

### 建议的权限配置
```json
{
  "read": "doc._openid == auth.openid",
  "write": "doc._openid == auth.openid"
}
```

对于 exercise_types:
```json
{
  "read": "auth != null",
  "write": false
}
```

---

## 初始化数据

### 运动类型示例数据
```javascript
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
    isPublic: true
  }
  // 更多运动类型...
]
```
