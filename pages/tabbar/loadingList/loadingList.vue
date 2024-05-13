<template>
	<view  class="container">
		<uni-notice-bar show-icon show-close single scrollable text="uni-app发布，开发一次、7端覆盖！" />
		<uni-section title="基础布局" subTitle="使用单一分栏创建基础的栅格布局" type="line">
			<uni-row>
				<uni-col>
					<view>
						<navigator url="/pages/billList/loadingTask"><button type="default">铺装任务列表</button></navigator>
					</view>
				</uni-col>
			</uni-row>			
		</uni-section>
	</view>
</template>

<script>
	import { mapState, mapActions } from 'vuex';
	export default {
		data() {
			return {
				currentPage: 1,
				pageSize: 20,
				total: 0,
			}
		},
		
		computed: {
			...mapState(['loadingList']),
			
			pagedLoadingList() {
				const start = (this.currentPage - 1) * this.pageSize;
				const end = this.currentPage * this.pageSize;
				return this.loadingList.slice(start, end);
			}
		},		
		
		created() {
			this.fetchData();
		},
		
		methods: {
			...mapActions(['fetchLoadingList']),
			
			fetchData() {
				this.fetchLoadingList().then(() => {
					this.total = this.loadingList.length;
				});
			},
			
			handlePageChange(e) {
				this.currentPage = e.current;
			}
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
		bottom: 5px; /* 设置为tabbar的高度 */
		left: 0;
		width: 100%;
		background-color: #ffffff;
		box-shadow: 0px -2px 10px rgba(0,0,0,0.1);
		z-index: 999; /* 确保分页器在内容上方 */
	}
</style>
