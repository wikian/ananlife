// app.js
const defaultAvatar = 'https://mmbiz.qpic.cn/mmbiz/icTdbqWNOwNRna42FI242Lcia07jQodd2FJGIYQfG0LAJGFxM4FbnQP6yfMxBgJ0F3YRqJCJ1aPAK2dQagdusBZg/0'

App({
  onLaunch: function () {
    // 初始化云开发
    if (!wx.cloud) {
      console.error('请使用 2.2.3 或以上的基础库以使用云能力')
    } else {
      wx.cloud.init({
        env: 'baby-life-xxxxx', // 替换为你的云环境ID
        traceUser: true,
      })
    }

    // 获取宝宝出生日期（用于计算成长天数）
    const babyBirthday = wx.getStorageSync('babyBirthday')
    if (!babyBirthday) {
      // 默认设置为当前日期（用户可后续修改）
      const today = new Date()
      wx.setStorageSync('babyBirthday', today.toISOString().split('T')[0])
    }
  },
  
  globalData: {
    userInfo: null,
    babyBirthday: wx.getStorageSync('babyBirthday') || new Date().toISOString().split('T')[0],
    // 奶量选项配置
    milkOptions: [55, 60, 65, 70, 75, 80, 85],
    milkMin: 30,
    milkMax: 200
  },
  
  // 格式化日期为"5月6日"格式
  formatDate: function(date) {
    const d = new Date(date)
    return `${d.getMonth() + 1}月${d.getDate()}日`
  },
  
  // 格式化时间为"15:30"格式
  formatTime: function(date) {
    const d = new Date(date)
    const hours = String(d.getHours()).padStart(2, '0')
    const minutes = String(d.getMinutes()).padStart(2, '0')
    return `${hours}:${minutes}`
  },
  
  // 计算相对时间差
  getTimeDiff: function(date) {
    const now = new Date()
    const target = new Date(date)
    const diff = now - target
    
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)
    
    if (minutes < 1) return '刚刚'
    if (minutes < 60) return `${minutes}分钟前`
    if (hours < 24) return `${hours}小时${minutes % 60}分钟前`
    return `${days}天前`
  },
  
  // 计算宝宝出生天数
  getBabyDays: function() {
    const birthday = new Date(this.globalData.babyBirthday)
    const today = new Date()
    const diffTime = today - birthday
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24))
    return Math.max(1, diffDays + 1)
  }
})
