<template>
  <view class="container">
    <view class="top-section">
      <text class="business-title">安研云智ODOO</text>
    </view>
    <view class="input-container">
      <uni-easyinput class="input-field" v-model="username" placeholder="请输入用户名" clearable></uni-easyinput>
      <uni-easyinput class="input-field" type=password v-model="password" placeholder="请输入密码" password clearable></uni-easyinput>
    </view>
	<button @click="submitLogin" class="login-btn">登录</button>

	<view class="uni-list">
			<view class="uni-list-cell uni-list-cell-pd">
				<view class="uni-list-cell-db">记住密码</view>
				<switch color="#5e6ad2" :checked="rememberMe" @change="switchChange"/>
			</view>
	</view>

    <view v-if="errorMessage" class="error-message">{{ errorMessage }}</view>

    <view class="settings-icon-container">
		<uni-icons @click="navigateToServerSetup" class="settings-icon" type="settings" size="30"></uni-icons>
    </view>


	</view>
</template>

<script>
	import { mapActions } from 'vuex';
	export default {
		data() {
			return {
			  serverUrl: '',
			  database: '',
			  username: '',
			  password: '',
			  errorMessage: '',
			  rememberMe: false,
			};
		},

		mounted() {
			//从本地存储中获取用户名和密码
			let loginInfo = uni.getStorageSync('loginInfo');
			if (loginInfo && loginInfo.rememberMe) {
				this.username = loginInfo.username;
				this.password = loginInfo.password;
				this.rememberMe = loginInfo.rememberMe;
			}
		},	
	
		methods: {
			...mapActions(['login']),

			switchChange: function (e) {
				this.rememberMe = e.detail.value;
				console.log('switch1 发生 change 事件，携带值为', e.detail.value)
			},

			async submitLogin() {
				this.serverUrl = uni.getStorageSync('serverUrl') || '';
				this.database = uni.getStorageSync('database') || '';
				if (!this.serverUrl || !this.database) {
					this.errorMessage = '请先配置服务器地址！';
					this.navigateToServerSetup();
					return;
				}
				
				
				if (!this.username || !this.password) {
					this.errorMessage = '输入内容不完整！';
					return;
				}
				this.errorMessage = '';
				try {
					await this.$store.commit('SET_SERVER_DETAILS', {
					  url: this.serverUrl,
					  db: this.database
					});
				
					await this.$store.commit('SET_CREDENTIALS', {
					  username: this.username,
					  password: this.password
					});
					await this.login();

					if (this.rememberMe) {
						// 如果用户选择了记住密码，将用户名和密码保存至本地存储
						console.log('Save User Info');
						uni.setStorageSync('loginInfo', {
							username: this.username,
							password: this.password,
							rememberMe: this.rememberMe
						});
						console.log('Saved to local storage:', this.username, this.password, this.rememberMe); // 打印保存到本地存储的数据
					} else {
					  // 如果用户未选择记住密码，清除本地存储的用户名和密码
						uni.removeStorageSync('loginInfo');
						console.log('Removed from local storage'); // 打印清除本地存储的信息
					}
				} catch (error) {
					this.errorMessage = error.message || '登录失败，请检查您的输入';
				}
			},
			
			navigateToServerSetup() {
			  uni.navigateTo({
				url: '/pages/serverSetup/serverSetup',
				animationType: 'pop-in',
				animationDuration: 200	
			  });
			},
		}
	}
</script>

<style>
	.top-section {
	  display: flex;
	  flex-direction: column;
	  align-items: center;
	  justify-content: center;
	  margin-bottom: 30px;  /* 增加间距 */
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
	  margin-bottom: 20px;  /* 增加间距 */
	}

	.login-btn {
	  width: 100%;
	  max-width: 360px;
	  padding: 10px;
	  margin-top: 20px;  /* 增加间距 */
	  color: white;
	  background-color: #5e6ad2;  /* 更改为鲜艳的颜色 */
	  border: none;
	  border-radius: 5px;
	}

	.login-btn:active {
	  background-color: #4f52b4;  /* 添加按下效果 */
	}

	.error-message {
	  color: red;
	  margin-top: 10px;
	}

	.links {
	  margin-top: 30px;  /* 增加间距 */
	}

	.link-text {
	  color: ##828fff;  /* 更改为鲜艳的颜色 */
	}

	.uni-list {
	  position: relative;
	  width: 100%;
	  display: flex;
	  flex-direction: column;
	}

	.uni-list-cell {
	  margin-top: 20px;  /* 增加间距 */
	  position: relative;
	  display: flex;
	  flex-direction: row;
	  justify-content: space-between;
	  align-items: center;
	}

	.settings-icon-container {
		position: fixed;
		right: 20px;
		bottom: 20px;
	}

	.settings-icon {
		font-family: "Uniicons";
		font-size: 24px;
	}	
	
</style>

