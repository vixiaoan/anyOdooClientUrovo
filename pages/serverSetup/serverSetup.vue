<template>
  <view class="container">
    <view class="top-section">
      <text class="business-title">服务配置</text>
    </view>
    <view class="input-container">
      <uni-easyinput class="input-field" v-model="serverUrl" placeholder="服务器地址" clearable></uni-easyinput>
      <uni-easyinput class="input-field" v-model="database" placeholder="数据库名称" clearable></uni-easyinput>
    </view>
    <button @click="submitConfig" class="login-btn">提交</button>
    <button @click="cancelConfig" class="cancel-btn">返回</button>
    <view v-if="errorMessage" class="error-message">{{ errorMessage }}</view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      serverUrl: '',
      database: '',
      errorMessage: '',
    };
  },

	onLoad() {
		// 获取本地存储的服务器地址和数据库名称
		this.serverUrl = uni.getStorageSync('serverUrl') || '';
		this.database = uni.getStorageSync('database') || '';
	},

  methods: {

	submitConfig() {
		if (!this.serverUrl || !this.database) {
			this.errorMessage = '输入内容不完整！';
			return;
		}
			this.errorMessage = '';

		  //保存服务器地址和数据库到本地
		try {
			uni.setStorageSync('serverUrl', this.serverUrl);
			uni.setStorageSync('database', this.database);
			uni.navigateBack();
		} catch (e) {
			// error handling
			console.log('Failed to save config:', e);
		}
	},

    cancelConfig() {
		uni.navigateBack();
    },
  },
};
</script>

<style>
  .top-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    margin-bottom: 30px;
  }

  .business-title {
    font-size: 24px;
    color: #5e6ad2;
    margin-top: 10px;
  }

  .input-container {
    width: 100%;
    max-width: 360px;
  }

  .input-field {
    margin-bottom: 20px;
  }

  .login-btn {
    width: 100%;
    max-width: 360px;
    padding: 10px;
    margin-top: 20px;
    color: white;
    background-color: #5e6ad2;
    border: none;
    border-radius: 5px;
  }
  
  .cancel-btn {
    width: 100%;
    max-width: 360px;
    padding: 10px;
    margin-top: 20px;
    color: #5e6ad2;
    background-color: #fff;
    border: 1px solid #5e6ad2;
    border-radius: 5px;
  }

  .login-btn:active, .cancel-btn:active {
    background-color: #4f52b4;
  }

  .error-message {
    color: red;
    margin-top: 10px;
  }
</style>
