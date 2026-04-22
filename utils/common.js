export function formatTimeSince(timestamp) {
    const now = Date.now();
    const diff = now - timestamp;

    if (diff < 0) return null; // 处理未来时间情况

    const minute = 60 * 1000;
    const hour = minute * 60;
    const day = hour * 24;
    const month = day * 30; // 按30天近似为一个月
    const threeMonths = month * 3;

    if (diff < minute) {
        return '1分钟';
    } else if (diff < hour) {
        return `${Math.floor(diff / minute)}分钟`;
    } else if (diff < day) {
        return `${Math.floor(diff / hour)}小时`;
    } else if (diff < month) {
        return `${Math.floor(diff / day)}天`;
    } else if (diff < threeMonths) {
        return `${Math.floor(diff / month)}个月`;
    } else {
        return null;
    }
}

export function gotoHome(){
	uni.showModal({
		title:"提示",
		content:'页面有误将返回首页',
		showCancel:false,
		success: (res) => {
			if(res.confirm){
				uni.reLaunch({
					url:'/pages/index/index'
				})
			}
		}
	})
}