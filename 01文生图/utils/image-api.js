const HUGGINGFACE_API_URL = 'https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0';

const generateImage = (prompt, apiKey) => {
  return new Promise((resolve, reject) => {
    wx.request({
      url: HUGGINGFACE_API_URL,
      method: 'POST',
      header: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      data: {
        inputs: prompt,
        parameters: {
          num_inference_steps: 50,
          guidance_scale: 7.5
        }
      },
      responseType: 'arraybuffer',
      success: (res) => {
        if (res.statusCode === 200) {
          const base64 = wx.arrayBufferToBase64(res.data);
          const imageUrl = `data:image/png;base64,${base64}`;
          resolve(imageUrl);
        } else {
          reject(new Error(`API返回错误: ${res.statusCode}`));
        }
      },
      fail: (err) => {
        reject(err);
      }
    });
  });
};

const mockGenerateImage = (prompt) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const mockImages = [
        'https://picsum.photos/1024/1024?random=1',
        'https://picsum.photos/1024/1024?random=2',
        'https://picsum.photos/1024/1024?random=3',
        'https://picsum.photos/1024/1024?random=4',
        'https://picsum.photos/1024/1024?random=5'
      ];
      const randomImage = mockImages[Math.floor(Math.random() * mockImages.length)];
      resolve(randomImage);
    }, 2000);
  });
};

module.exports = {
  generateImage,
  mockGenerateImage
};