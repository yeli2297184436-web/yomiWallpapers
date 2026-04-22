<template>
	<view class="classlist">
		<!-- 头部加载loading -->
		<view class="loadingLayout" v-if="!classList.length && !noData">
			<uni-load-more status="loading"></uni-load-more>
		</view>
		<view class="content">
				<navigator 
				 :url="`/pages/preview/preview?id=${item._id}`"
				 class="item" 
				 v-for="item in classList" 
				 :key="item._id">
					<image :src="item.smallPicurl" mode="aspectFill"></image>
				</navigator>
		</view>
		<!-- 底部加载loading -->
		<view class="loadingLayout" v-if="classList.length || noData">
			<uni-load-more :status="noData ? 'noMore' : 'loading'  "></uni-load-more>
		</view>
		<!-- 底部增加距离，适应有虚拟按键的手机 -->
		<view class="safe-area-inset-bottom">
		</view>
	</view>
</template>

<script setup>
import {onMounted, ref} from 'vue'
import { apiGetClassList ,apiGetHistoryClassList} from '../../api/api'
import {onLoad,onReachBottom} from '@dcloudio/uni-app'
import { gotoHome } from '../../utils/common'

const classList = ref([])
const id = ref('')
const name = ref('')
const noData = ref(false)


//定义data参数
const queryParams = {
	pageNum:1,
	pageSize:12
}

onLoad((e)=>{
	console.log(e)
	 // id.value = e.id
	 // let type = e.type
	 // name.value = e.name
	 // queryParams.classid = id.value
	 // if(type) queryParams.type = type
	 // if(!id)gotoHome()
	 // //修改导航标题
	 // uni.setNavigationBarTitle({
	 // 	title:name.value
	 // })
	 //执行获取分类列表方法
	 // getClassList()
	 
		 id.value = e.id
		 let type = e.type
		 name.value = e.name
		 // let {id=null,name=null,type=null} = e;
	 	if(type) queryParams.type = type;
	 	if(id.value) queryParams.classid = id.value;	
	 	
	 	//修改导航标题
	 	uni.setNavigationBarTitle({
	 		title:name
	 	})
	 	//执行获取分类列表方法
	 	getClassList();
})

onReachBottom(()=>{
	if(noData.value) return
	queryParams.pageNum++;
	getClassList()
})

//获取分类列表网络数据
const getClassList = async ()=>{
	let res
	if(queryParams.classid) res = await  apiGetClassList(queryParams)
	if(queryParams.type) res = await apiGetClassList(queryParams)
	classList.value = [...classList.value, ...res.data]
	uni.setStorageSync('storgClassList',classList.value)
	if(queryParams.pageSize > res.data.length){
		noData.value = true
	}
}

</script>

<style lang="scss" scoped>
.classlist{
	.content{
		display: grid;
		grid-template-columns: repeat(3,1fr);
		gap: 5rpx;
		padding: 5rpx;
		.item{
			height: 440rpx;
			image{
				width: 100%;
				height: 100%;
				display: block;
			}
		}
	}
}	
</style>
