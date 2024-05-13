import Vue from 'vue';
import Vuex from 'vuex';
import OdooService from '../serives/odooService.js'; 

Vue.use(Vuex);

const store = new Vuex.Store({
	state: {
		odoo: new OdooService('', '', '', ''), 	// 初始值为空或者预定义的值
		sessionInfo: null ,						// 会话信息
		loadingList: {
		    items: [],      					// 用来存储铺装任务列表的条目
		    total: 0,       					// 用来存储铺装任务列表的总记录数
		},
	},

	mutations: {
		SET_SESSION_INFO(state, sessionInfo) {
			state.sessionInfo = sessionInfo;
		},    
		SET_CREDENTIALS(state, { username, password }) {
			if (state.odoo) {
				state.odoo.username = username;
				state.odoo.password = password;
			}
		},
		
		SET_SERVER_DETAILS(state, { url, db }) {
			if (state.odoo) {
				state.odoo.url = url;
				state.odoo.db = db;
			}
		},
		
		SET_LOADING_LIST(state, { items, total }) {
			state.loadingList.items = [...state.loadingList.items, ...items];
			state.loadingList.total = total;
		},
		
	},
	
	actions: {

	//登录
		async login({ commit, state }) {
			try {
				const sessionInfo = await state.odoo.login();
				commit('SET_SESSION_INFO', sessionInfo);
				uni.setStorageSync('uid', sessionInfo.uid);
				  // 使用 uni-app 的存储 API
				uni.setStorage({
					key: 'sessionInfo',
					data: JSON.stringify(sessionInfo),
					success: function () {
					  console.log('Session info saved successfully.');
					},
					fail: function () {
					  console.error('Failed to save session info.');
					}
				});
				uni.switchTab({
				  url: '/pages/tabbar/loadingList/loadingList'
				});	
			} catch (error) {
			  console.error('登录失败:', error);
			  throw error;
			}
		},

		async fetchLoadingList({ commit, state }, { page = 1, pageSize = 20, condition = [] }) {
			try {
				if (!await dispatch('checkOdooAuthentication')) {
					return;
				};
				const offset = (page - 1) * pageSize; // 计算分页的偏移量
				let model = 'any.loading';
				let fields = ['name', 'date', 'customer_name', 'container_number'];
				const items = await state.odoo.fetchModelList(model, condition, fields, offset, pageSize);
				const total = await state.odoo.countModelList(model, condition);
				commit('SET_LOADING_LIST', { items, total });
				} catch (error) {
					console.error('获取铺装列表失败:', error);
					throw error;
				}
		},

		async fetchRecordList({ state, dispatch }, { model, fields, condition = [], page = 1, pageSize = 20 }) {
			if (!await dispatch('checkOdooAuthentication')) {
			  return null; // 没有验证通过，返回空
			}
			try {
			  const offset = (page - 1) * pageSize; // 计算分页的偏移量
			  const items = await state.odoo.fetchModelList(model, condition, fields, offset, pageSize);
			  const total = await state.odoo.countModelList(model, condition);
			  return { items, total };  // 直接返回结果
			} catch (error) {
			  console.error('获取列表失败:', error);
			  throw error;
			}
		},

		async checkOdooAuthentication({ state }) {
			if (!state.odoo || !state.odoo.uid) {
				uni.redirectTo({
					url: '/pages/login/login'
				});
				return false;
			}
			return true;
		},

  },	
});


export default store;