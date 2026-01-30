// custom-tab-bar/index.js
Component({
  data: {
    active: 0,
    iconPaths: [
      '/assets/CodeBubbyAssets/1_41/11.svg',
      '/assets/CodeBubbyAssets/1_41/12.svg',
      '/assets/CodeBubbyAssets/1_41/14.svg',
      '/assets/CodeBubbyAssets/1_41/15.svg'
    ],
    selectedIconPaths: [
      '/assets/CodeBubbyAssets/1_41/11.svg',
      '/assets/CodeBubbyAssets/1_41/42.svg',
      '/assets/CodeBubbyAssets/1_41/14.svg',
      '/assets/CodeBubbyAssets/1_41/15.svg'
    ]
  },

  methods: {
    switchTab(e) {
      const index = e.currentTarget.dataset.index
      const path = e.currentTarget.dataset.path

      if (this.data.active === index) {
        return
      }

      this.setData({
        active: index
      })

      wx.switchTab({
        url: path,
        fail: (err) => {
          console.log('切换失败', err)
          wx.redirectTo({
            url: path
          })
        }
      })
    }
  }
})

