# 数据库初始化说明

## 已创建的数据库集合

✅ **users** - 用户信息集合  
✅ **exercise_records** - 运动记录集合  
✅ **daily_stats** - 每日统计集合  
✅ **exercise_types** - 运动类型集合  
✅ **achievements** - 成就集合  

## 部署云函数

### 1. 部署 login 云函数
在微信开发者工具中:
1. 右键点击 `cloudfunctions/login` 目录
2. 选择 "上传并部署:云端安装依赖"
3. 等待部署完成

### 2. 部署 initData 云函数
在微信开发者工具中:
1. 右键点击 `cloudfunctions/initData` 目录
2. 选择 "上传并部署:云端安装依赖"
3. 等待部署完成

## 初始化运动类型数据

### 方法1: 在小程序中调用
```javascript
wx.cloud.callFunction({
  name: 'initData',
  data: {
    action: 'initExerciseTypes'
  }
}).then(res => {
  console.log('初始化结果:', res.result)
})
```

### 方法2: 在云开发控制台调用
1. 打开云开发控制台
2. 进入云函数页面
3. 找到 `initData` 云函数
4. 点击 "云端测试"
5. 输入以下参数:
```json
{
  "action": "initExerciseTypes"
}
```
6. 点击 "测试" 按钮

## 配置数据库权限规则

在云开发控制台中,为每个集合配置安全规则:

### users 集合
```json
{
  "read": "doc._openid == auth.openid",
  "write": "doc._openid == auth.openid"
}
```

### exercise_records 集合
```json
{
  "read": "doc._openid == auth.openid",
  "write": "doc._openid == auth.openid"
}
```

### daily_stats 集合
```json
{
  "read": "doc._openid == auth.openid",
  "write": "doc._openid == auth.openid"
}
```

### exercise_types 集合(公开数据)
```json
{
  "read": "auth != null",
  "write": false
}
```

### achievements 集合
```json
{
  "read": "doc._openid == auth.openid",
  "write": "doc._openid == auth.openid"
}
```

## 数据库管理入口

控制台地址: https://tcb.cloud.tencent.com/dev?envId=feynman-assistant-7edy9h922067e6#/db/doc

## 注意事项

1. **权限规则**: 必须先配置好权限规则,否则可能导致数据库操作失败
2. **云函数部署**: 云函数部署后需要等待几秒钟才能使用
3. **初始化数据**: 运动类型数据只需要初始化一次,重复调用会提示"已存在"
4. **用户初始化**: 用户数据会在首次打开小程序时自动初始化

## 下一步

数据库创建完成后,可以开始开发以下功能:
- 用户登录和身份获取
- 运动数据记录和存储
- 每日统计数据的展示
- 成就系统的实现
