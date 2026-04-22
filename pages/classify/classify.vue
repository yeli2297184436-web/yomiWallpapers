<template>
	<view class="classLayout pageBg">
		<!-- 顶部搜索区域 -->
		<custom-nav-bar title="分类"></custom-nav-bar>
		<view class="classify">
			<theme-item 
			v-for="item in classifyList" 
			:key="item._id"
			:item="item"
			></theme-item>
		</view>
	</view>
</template>

<script setup>
import {onMounted, ref}  from 'vue'
import { apiGetClassify } from '../../api/api'
	
const classifyList = ref([])

//专题精选
	const getClassify = async ()=>{
		let res = await apiGetClassify({
			pageSize:15
		})
		classifyList.value = res.data
	}
	onMounted(()=>{
		getClassify()
	})
</script>

<style lang="scss" scoped>
.classify{
	padding: 30rpx;
	display: grid;
	grid-template-columns: repeat(3,1fr);
	gap:15rpx;
}	       
</style>
