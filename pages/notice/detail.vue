<template>
	<view class="noticeLayout">
		<view class="title">
			<view class="tag">
				<uni-tag inverted  text="置顶" type="error"></uni-tag>
			</view>
			<view class="font">{{detail.title}}</view>
		</view>
		
		<view class="info">
			<view class="item">{{detail.author}}</view>
			<view class="item">
				
				
				<uni-dateformat :date="detail.publish_date" format="yyyy-MM-dd hh:m:ss"></uni-dateformat>
			</view>
		</view>
		
		<!-- 富文本渲染，类似 v-html -->
		<view class="content">
			<!-- 第一种方法，外部插件 -->
			<mp-html :content="detail.content"></mp-html>
			<!-- 第二种方法，uniapp自带 -->
			<!-- <rich-text :nodes="detail.content"></rich-text> -->
		</view>
		
		<view class="count">
			阅读 {{detail.view_count}}
		</view>
		
		
	</view>
</template>

<script setup>
import { ref } from 'vue';
import { apiNoticeDetail } from '../../api/api';
import {onLoad} from '@dcloudio/uni-app'

const detail = ref({})
let noticeId

onLoad((e)=>{
	noticeId = e.id
	getNoticeDetail()
})

const getNoticeDetail = ()=>{
	apiNoticeDetail({id:noticeId}).then(res=>{
		detail.value = res.data
	})
}

</script>

<style lang="scss" scoped>
	  .noticeLayout{
	  	padding:30rpx;
	  		.title{
	  			font-size: 40rpx;
	  			color:#111;
	  			line-height: 1.6em;
	  			padding-bottom:30rpx;
	  			display: flex;
	  			.tag{
	  				transform: scale(0.8);
	  				transform-origin: left center;
	  				flex-shrink: 0;	
	  			}
	  			.font{
	  				padding-left:6rpx;
	  			}
	  		}
	  		.info{
	  			display: flex;
	  			align-items: center;
	  			color:#999;
	  			font-size: 28rpx;
	  			.item{
	  				padding-right: 20rpx;
	  			}
	  		}
	  		.content{
				text-align: center;
	  			padding:50rpx 0;
	  		}
	  		.count{
	  			color:#999;
	  			font-size: 28rpx;
	  		}
	  }    
	   ._block{
		   text-align: center;
	   }
</style>
