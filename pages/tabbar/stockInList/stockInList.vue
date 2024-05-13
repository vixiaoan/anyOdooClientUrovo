<template>
	<view class="container">
		<view>
			<uni-search-bar  v-model="searchQuery" @input="onSearchInput">
			</uni-search-bar>
		</view>
		<scroll-view class="list-container" scroll-y="true" scroll-top="true"
			 @scrolltolower="loadMoreData" style="height: 100%;">
		  <uni-list>
			<uni-list-item direction="column" v-for="(item, index) in recordItems" :key="index">
				<template v-slot:header>
					<view class="header-row">
						<text class="row-title">{{ item.customer_name }}</text>
						<text class="row-subtitle">{{ item.container_number }}</text>
					</view>
					<view class="body-row">
						<text class="row-label"> {{ item.date }}</text>
						<text class="row-label row-label-end"> {{ item.name }}</text>
					</view>
				</template>
			</uni-list-item>
		  </uni-list>

		  <view v-if="loadingMore" class="loading-container">
			<view class="loading-text">加载中...</view>
		  </view>
		</scroll-view>
	</view>
</template>

<script>
	import { mapState, mapActions } from 'vuex';
	export default {
		data() {
		  return {
			model: 'any.loading',
			fields: ['name', 'date', 'customer_name', 'container_number'],
			condition: [],
			recordItems: [],
			recordTotal: 0,
			currentPage: 1,
			pageSize: 20,
			loadingMore: false,
			searchQuery: '',
			searchDebounce: null,  // 防抖定时器
		  }
		},
		
		computed: {
		},
		
		created() {
		  this.fetchData();
		},
		
		methods: {
			...mapActions(['fetchRecordList']),
		  
			async fetchData() {
			  const result = await this.fetchRecordList({
				model: this.model,
				fields: this.fields,
				condition: this.condition,
				page: this.currentPage,
				pageSize: this.pageSize
			  });
			  if (result) {
				this.recordItems = result.items;
				this.recordTotal = result.total;
			  }
			},
			
			loadMoreData() {
				if (!this.loadingMore && this.recordItems.length < this.recordTotal) {
				  this.loadingMore = true;
				  this.fetchRecordList({
					model: this.model,
					fields: this.fields,
					condition: this.condition,
					page: ++this.currentPage, // 先增加页数，再发送请求
					pageSize: this.pageSize
				  }).catch(error => {
					console.error('加载更多数据失败:', error);
					this.currentPage--; // 如果失败，页数减1回退
				  }).finally(() => {
					this.loadingMore = false;
				  });
				}
			},

			onSearchInput() {
				// 清除上一个定时器
				if (this.searchDebounce) {
					clearTimeout(this.searchDebounce);
				}
				// 设置一个新的定时器
				this.searchDebounce = setTimeout(() => {
					this.searchDebounce = null;  // 清理定时器变量
					this.currentPage = 1;  // 重置页码
					this.recordItems = [];  // 清空当前记录
					this.condition = [
						'|',
						['name', 'ilike', this.searchQuery],
						['customer_name', 'ilike', this.searchQuery],
					];
					this.fetchData();  // 执行搜索查询
				}, 500);  // 延迟500毫秒后执行
			},
	
		}
	}
</script>

<style>

	.card {
		padding: 20px;
		margin-bottom: 15px;
		background-color: #fff;
		box-shadow: 0px 2px 10px rgba(0,0,0,0.1);
		border-radius: 10px;
	}

	.header, .body {
		display: flex;
		margin-bottom: 10px;
	}

	.title {
		font-size: 1em;
		font-weight: bold;
		color: #333;
	}

	.content {
		flex: 1;
		font-size: 0.9em;
		color: #666;
	}

	.icon {
		width: 20px;
		height: 20px;
		margin-right: 10px;
	}

	.row {
		display: flex;
		align-items: center;
		margin-bottom: 5px;
	}

	.pagination-container {
		position: fixed;
		bottom: 0px; /* 设置为tabbar的高度 */
		left: 0;
		width: 100%;
		background-color: #ffffff;
		box-shadow: 0px -2px 10px rgba(0,0,0,0.1);
		z-index: 999; /* 确保分页器在内容上方 */
	}
	
  .loading-container {
    padding: 10px;
    text-align: center;
  }
  .loading-text {
    font-size: 14px;
    color: #666;
  }	
  
  .header-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .row-title {
	font-size: 0.75em; /* 较小的字号 */  
    font-weight: bold;
  }
  .row-subtitle {
    font-size: 0.75em; /* 较小的字号 */
    color: #999; /* 浅灰色 */
    margin-left: 10px; /* 与title有一定间隔 */
  }
  .body-row {
    display: flex;
    justify-content: space-between;
	margin-top: 10px;
    align-items: center;
    font-size: 0.75em; /* 较小的字号 */
    color: #999; /* 浅灰色 */
  }
  .row-label {
    display: block; /* 如果需要换行显示则使用block */
  } 
	.row-label-end{
		margin-left: 10px;	
	}
</style>
