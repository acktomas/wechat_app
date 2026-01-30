// utils/util.js

// 格式化数字，添加千分位
const formatNumber = (num) => {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

// 格式化日期
const formatDate = (date) => {
  const d = new Date(date)
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  
  return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]}`
}

// 计算百分比
const calculatePercentage = (current, target) => {
  return Math.round((current / target) * 100)
}

// 生成日期数组
const generateDateRange = (days = 7) => {
  const dates = []
  const today = new Date()
  
  for (let i = -Math.floor(days / 2); i <= Math.floor(days / 2); i++) {
    const date = new Date(today)
    date.setDate(today.getDate() + i)
    dates.push({
      date: date.getDate(),
      fullDate: formatDate(date),
      isToday: i === 0
    })
  }
  
  return dates
}

// 获取星期几
const getWeekDay = (date) => {
  const d = new Date(date)
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  return days[d.getDay()]
}

// 显示提示
const showToast = (title, icon = 'none') => {
  wx.showToast({
    title: title,
    icon: icon,
    duration: 2000
  })
}

// 显示加载
const showLoading = (title = '加载中...') => {
  wx.showLoading({
    title: title,
    mask: true
  })
}

// 隐藏加载
const hideLoading = () => {
  wx.hideLoading()
}

module.exports = {
  formatNumber,
  formatDate,
  calculatePercentage,
  generateDateRange,
  getWeekDay,
  showToast,
  showLoading,
  hideLoading
}
