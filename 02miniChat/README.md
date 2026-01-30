# MiniChat 健身追踪小程序

## 项目介绍

这是一个基于设计稿开发的健身追踪微信小程序,包含运动数据统计、卡路里消耗追踪、运动项目管理等功能。已集成腾讯云CloudBase云开发服务。

## 项目结构

```
├── app.js                 # 小程序逻辑
├── app.json              # 小程序公共配置
├── app.wxss              # 小程序公共样式
├── project.config.json   # 项目配置文件
├── sitemap.json          # 站点地图配置
├── pages/                # 页面目录
│   ├── index/           # 首页
│   ├── activity/        # 活动页
│   └── exercises/       # 运动页
├── utils/               # 工具函数
│   └── util.js         # 通用工具函数
├── assets/             # 静态资源
│   └── CodeBubbyAssets/ # 设计稿资源
└── cloudfunctions/     # 云函数目录
```

## CloudBase 集成

### 环境信息
- **环境ID**: feynman-assistant-7edy9h922067e6
- **环境别名**: feynman-assistant
- **区域**: 上海 (ap-shanghai)
- **套餐**: 个人版
- **数据库**: 已启用 NoSQL 数据库
- **存储**: 已启用云存储
- **云函数**: 已启用云函数服务

### 云开发功能
- **数据库**: 支持运动数据存储、用户数据管理
- **云函数**: 支持后端逻辑处理、AI模型调用
- **云存储**: 支持图片、文件存储
- **AI能力**: 支持文本生成、流式输出

### 初始化代码
```javascript
// app.js
App({
  onLaunch() {
    wx.cloud.init({
      env: 'feynman-assistant-7edy9h922067e6',
      traceUser: true
    })
  }
})
```

## 功能特性

### 首页 (index)
- 今日运动数据概览
- 环形进度图展示运动完成度
- 日期选择器查看不同日期的运动记录
- 积分、步数、卡路里统计
- 运动项目卡片展示

### 活动页 (activity)
- 周期性数据统计(日/周/月/全部)
- 多层环形图表展示
- 卡路里消耗统计
- 本周与上周数据对比
- 周柱状图展示

### 运动页 (exercises)
- 运动项目列表
- 运动详情展示
- 运动进度追踪

### 个人页 (profile)
- 用户信息展示
- 运动历史记录
- 个人设置

## 开发指南

### 环境要求
- 微信开发者工具
- 小程序 AppID: wx099d8efb13114b5e
- CloudBase 环境: feynman-assistant-7edy9h922067e6

### 快速开始
1. 克隆项目到本地
2. 使用微信开发者工具打开项目目录
3. 确认 `project.config.json` 中的 `appid` 和 `cloudbaseRoot` 已正确配置
4. 点击编译运行

### 样式规范
- 使用 rpx 单位适配不同屏幕
- 主色调:#23A6C2 (蓝色)、#C3DF10 (绿色)
- 字体大小:24rpx - 96rpx
- 圆角:20rpx - 40rpx

### 组件使用
- 底部导航栏:全局组件,在 `app.wxss` 中定义
- 自定义图标:使用 SVG 格式,存放在 `assets` 目录
- 图片资源:支持 PNG 格式

### CloudBase 开发
- 小程序天然免登录,通过 `cloud.getWXContext().OPENID` 获取用户身份
- 使用 `wx.cloud.database()` 访问数据库
- 使用 `wx.cloud.callFunction()` 调用云函数
- 使用 `wx.cloud.extend.AI` 调用 AI 模型

## 注意事项

1. 请确保 `project.config.json` 中的 `appid` 已正确配置
2. SVG 图标资源需要正确引用路径
3. 开发前请阅读微信小程序官方文档
4. 所有页面均遵循设计稿样式规范
5. CloudBase 环境已配置,可在微信开发者工具中查看云开发控制台

## 技术栈
- 微信小程序原生开发
- WXML / WXSS / JavaScript
- 微信小程序 API
- CloudBase 云开发

## 云开发控制台
- 控制台地址: https://tcb.cloud.tencent.com/dev?envId=feynman-assistant-7edy9h922067e6

## 许可证
MIT License
