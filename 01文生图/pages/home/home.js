const app = getApp()
const { generateImage, mockGenerateImage } = require('../../utils/image-api.js')

Page({
  data: {
    activeTab: 'home',
    prompt: '',
    imageUrl: '',
    isGenerating: false,
    errorMessage: '',
    useRealAPI: false,
    apiKey: ''
  },

  onLoad(options) {
    this.loadSettings()
  },

  onReady() {

  },

  onShow() {
    this.setData({
      activeTab: 'home'
    })
  },

  onHide() {

  },

  onUnload() {

  },

  loadSettings() {
    const useRealAPI = wx.getStorageSync('useRealAPI') || false
    const apiKey = wx.getStorageSync('apiKey') || ''
    this.setData({
      useRealAPI,
      apiKey
    })
  },

  saveSettings() {
    wx.setStorageSync('useRealAPI', this.data.useRealAPI)
    wx.setStorageSync('apiKey', this.data.apiKey)
  },

  onPromptInput(e) {
    this.setData({
      prompt: e.detail.value
    })
  },

  onApiKeyInput(e) {
    this.setData({
      apiKey: e.detail.value
    })
  },

  onSwitchAPI(e) {
    this.setData({
      useRealAPI: e.detail.value
    })
    this.saveSettings()
  },

  async generateImage() {
    if (!this.data.prompt.trim()) {
      wx.showToast({
        title: '请输入图片描述',
        icon: 'none',
        duration: 2000
      })
      return
    }

    if (this.data.useRealAPI && !this.data.apiKey.trim()) {
      wx.showToast({
        title: '请先配置API密钥',
        icon: 'none',
        duration: 2000
      })
      return
    }

    this.setData({
      isGenerating: true,
      imageUrl: '',
      errorMessage: ''
    })

    try {
      let imageUrl
      if (this.data.useRealAPI) {
        imageUrl = await generateImage(this.data.prompt, this.data.apiKey)
      } else {
        imageUrl = await mockGenerateImage(this.data.prompt)
      }
      
      this.setData({
        imageUrl: imageUrl,
        isGenerating: false
      })

      wx.showToast({
        title: '图片生成成功',
        icon: 'success',
        duration: 2000
      })
    } catch (error) {
      console.error('图片生成失败:', error)
      this.setData({
        errorMessage: '图片生成失败，请重试',
        isGenerating: false
      })

      wx.showToast({
        title: '图片生成失败',
        icon: 'none',
        duration: 2000
      })
    }
  },

  previewImage() {
    if (!this.data.imageUrl) return
    
    wx.previewImage({
      current: this.data.imageUrl,
      urls: [this.data.imageUrl]
    })
  },

  saveImage() {
    if (!this.data.imageUrl) return
    
    wx.showLoading({
      title: '保存中...'
    })

    wx.downloadFile({
      url: this.data.imageUrl,
      success: (res) => {
        if (res.statusCode === 200) {
          wx.saveImageToPhotosAlbum({
            filePath: res.tempFilePath,
            success: () => {
              wx.hideLoading()
              wx.showToast({
                title: '保存成功',
                icon: 'success',
                duration: 2000
              })
            },
            fail: (err) => {
              wx.hideLoading()
              console.error('保存图片失败:', err)
              wx.showToast({
                title: '保存失败',
                icon: 'none',
                duration: 2000
              })
            }
          })
        }
      },
      fail: (err) => {
        wx.hideLoading()
        console.error('下载图片失败:', err)
        wx.showToast({
          title: '下载失败',
          icon: 'none',
          duration: 2000
        })
      }
    })
  },

  onPullDownRefresh() {

  },

  onReachBottom() {

  },

  onShareAppMessage() {

  }
})