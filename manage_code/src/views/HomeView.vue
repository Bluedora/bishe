<template>
	<div class="home_view">

		<div class="countList">
			<el-collapse-transition v-if="btnAuth('shangpinxinxi','首页总数')">
				<el-card v-show="countTypeList.closeshangpinxinxiCountType" class="count-item">
					<template #header>
						<div class="card_head_title">
							商品信息
						</div>
						<div class="card_head_right">
							<el-icon @click="countTypeClick('hiddenshangpinxinxiCountType')" class="showIcons"
								:class="countTypeList.hiddenshangpinxinxiCountType?'showIcons1':''">
								<ArrowUpBold />
							</el-icon>
							<el-icon @click="countTypeClick('closeshangpinxinxiCountType')" class="closeIcons">
								<CloseBold />
							</el-icon>
						</div>
					</template>
					<el-collapse-transition>
						<div class="count_item" v-show="countTypeList.hiddenshangpinxinxiCountType">
							<div class="count_title"><span>商品信息总数</span></div>
							<div class="count_num"><countTo :startVal="0" :endVal="shangpinxinxiCount" :duration="1000"></countTo></div>
						</div>
					</el-collapse-transition>
				</el-card>
			</el-collapse-transition>
			<el-collapse-transition v-if="btnAuth('orders','首页总数')">
				<el-card v-show="countTypeList.closeordersCountType" class="count-item">
					<template #header>
						<div class="card_head_title">
							商品订单
						</div>
						<div class="card_head_right">
							<el-icon @click="countTypeClick('hiddenordersCountType')" class="showIcons"
								:class="countTypeList.hiddenordersCountType?'showIcons1':''">
								<ArrowUpBold />
							</el-icon>
							<el-icon @click="countTypeClick('closeordersCountType')" class="closeIcons">
								<CloseBold />
							</el-icon>
						</div>
					</template>
					<el-collapse-transition>
						<div class="count_item" v-show="countTypeList.hiddenordersCountType">
							<div class="count_title"><span>商品订单总数</span></div>
							<div class="count_num"><countTo :startVal="0" :endVal="ordersCount" :duration="1000"></countTo></div>
						</div>
					</el-collapse-transition>
				</el-card>
			</el-collapse-transition>
			<el-collapse-transition v-if="btnAuth('yonghu','首页总数')">
				<el-card v-show="countTypeList.closeyonghuCountType" class="count-item">
					<template #header>
						<div class="card_head_title">
							用户
						</div>
						<div class="card_head_right">
							<el-icon @click="countTypeClick('hiddenyonghuCountType')" class="showIcons"
								:class="countTypeList.hiddenyonghuCountType?'showIcons1':''">
								<ArrowUpBold />
							</el-icon>
							<el-icon @click="countTypeClick('closeyonghuCountType')" class="closeIcons">
								<CloseBold />
							</el-icon>
						</div>
					</template>
					<el-collapse-transition>
						<div class="count_item" v-show="countTypeList.hiddenyonghuCountType">
							<div class="count_title"><span>用户总数</span></div>
							<div class="count_num"><countTo :startVal="0" :endVal="yonghuCount" :duration="1000"></countTo></div>
						</div>
					</el-collapse-transition>
				</el-card>
			</el-collapse-transition>
		</div>

<div class="row3">
		<div class="home_news">
			<div class="title">商品资讯</div>
<div class="list">
    <div class="item" v-for="(item,index) in newsList" :key="index"  @click="newsDetailClick(item)">
        <div class="row1">
            <div class="t1">{{item.title}}</div>
            <div class="time">{{moment(item.addtime).format('YYYY-MM-DD')}}</div>
        </div>
        <div class="row2">
            <div>{{item.introduction}}</div>
        </div>
    </div>
</div>
		</div>
		<el-dialog v-model="newsDialog.visible" title="商品资讯" :append-to-body="true" width="60%" class="home_newsDialog">
			<div class="newsTitle" style="text-align: center;font-size: 20px;padding: 0 0 20px;color:#000;font-weight: bold;">{{newsDialog.detail.title}}</div>
			<div class="newImg" v-if="newsDialog.detail.picture">
				<img :src="newsDialog.detail.imgUrl" style="width:100%;height: 100%;object-fit: cover;max-height: 200px;"/>
			</div>
			<div class="newContent">
				<span v-html="newsDialog.detail.content"></span>
			</div>
		</el-dialog>



</div>


		<div class="chartList">
			<el-collapse-transition v-if="btnAuth('shangpinxinxi','首页统计')">
				<el-card v-show="cardTypeList.closeshangpinxinxiChartType1" class="chart-item">
					<template #header>
						<div class="card_head_title">
							商品信息
						</div>
						<div class="card_head_right">
							<el-icon @click="cardTypeClick('hiddenshangpinxinxiChartType1')" class="showIcons"
									 :class="cardTypeList.hiddenshangpinxinxiChartType1?'showIcons1':''">
								<ArrowUpBold />
							</el-icon>
							<el-icon @click="cardTypeClick('closeshangpinxinxiChartType1')" class="closeIcons">
								<CloseBold />
							</el-icon>
						</div>
					</template>
					<el-collapse-transition>
						<div class="card_item" v-show="cardTypeList.hiddenshangpinxinxiChartType1">
							<div class="chart-title"><span>商品类型统计</span></div>
							<div id="shangpinxinxishangpinleixingEchart1" class="Echart" style="width: 100%;height: 400px;"></div>
						</div>
					</el-collapse-transition>
				</el-card>
			</el-collapse-transition>
			<el-collapse-transition v-if="btnAuth('shangpinxinxi','首页统计')">
				<el-card v-show="cardTypeList.closeshangpinxinxiChartType2" class="chart-item">
					<template #header>
						<div class="card_head_title">
							商品信息
						</div>
						<div class="card_head_right">
							<el-icon @click="cardTypeClick('hiddenshangpinxinxiChartType2')" class="showIcons"
									 :class="cardTypeList.hiddenshangpinxinxiChartType2?'showIcons2':''">
								<ArrowUpBold />
							</el-icon>
							<el-icon @click="cardTypeClick('closeshangpinxinxiChartType2')" class="closeIcons">
								<CloseBold />
							</el-icon>
						</div>
					</template>
					<el-collapse-transition>
						<div class="card_item" v-show="cardTypeList.hiddenshangpinxinxiChartType2">
							<div class="chart-title"><span>商品价格统计</span></div>
							<div id="shangpinxinxipriceEchart2" class="Echart" style="width: 100%;height: 400px;"></div>
						</div>
					</el-collapse-transition>
				</el-card>
			</el-collapse-transition>
			<el-collapse-transition v-if="btnAuth('shangpinxinxi','首页统计')">
				<el-card v-show="cardTypeList.closeshangpinxinxiChartType3" class="chart-item">
					<template #header>
						<div class="card_head_title">
							商品信息
						</div>
						<div class="card_head_right">
							<el-icon @click="cardTypeClick('hiddenshangpinxinxiChartType3')" class="showIcons"
									 :class="cardTypeList.hiddenshangpinxinxiChartType3?'showIcons3':''">
								<ArrowUpBold />
							</el-icon>
							<el-icon @click="cardTypeClick('closeshangpinxinxiChartType3')" class="closeIcons">
								<CloseBold />
							</el-icon>
						</div>
					</template>
					<el-collapse-transition>
						<div class="card_item" v-show="cardTypeList.hiddenshangpinxinxiChartType3">
							<div class="chart-title"><span>收藏数统计</span></div>
							<div id="shangpinxinxistoreupNumberEchart3" class="Echart" style="width: 100%;height: 400px;"></div>
						</div>
					</el-collapse-transition>
				</el-card>
			</el-collapse-transition>
			<el-collapse-transition v-if="btnAuth('orders','首页统计')">
				<el-card v-show="cardTypeList.closeordersChartType1" class="chart-item">
					<template #header>
						<div class="card_head_title">
							商品订单
						</div>
						<div class="card_head_right">
							<el-icon @click="cardTypeClick('hiddenordersChartType1')" class="showIcons"
									 :class="cardTypeList.hiddenordersChartType1?'showIcons1':''">
								<ArrowUpBold />
							</el-icon>
							<el-icon @click="cardTypeClick('closeordersChartType1')" class="closeIcons">
								<CloseBold />
							</el-icon>
						</div>
					</template>
					<el-collapse-transition>
						<div class="card_item" v-show="cardTypeList.hiddenordersChartType1">
							<div class="chart-title"><span>商品销售总价统计</span></div>
							<div id="orderstotalEchart1" class="Echart" style="width: 100%;height: 400px;"></div>
						</div>
					</el-collapse-transition>
				</el-card>
			</el-collapse-transition>
			<el-collapse-transition v-if="btnAuth('yonghu','首页统计')">
				<el-card v-show="cardTypeList.closeyonghuChartType1" class="chart-item">
					<template #header>
						<div class="card_head_title">
							用户
						</div>
						<div class="card_head_right">
							<el-icon @click="cardTypeClick('hiddenyonghuChartType1')" class="showIcons"
									 :class="cardTypeList.hiddenyonghuChartType1?'showIcons1':''">
								<ArrowUpBold />
							</el-icon>
							<el-icon @click="cardTypeClick('closeyonghuChartType1')" class="closeIcons">
								<CloseBold />
							</el-icon>
						</div>
					</template>
					<el-collapse-transition>
						<div class="card_item" v-show="cardTypeList.hiddenyonghuChartType1">
							<div class="chart-title"><span>用户性别统计</span></div>
							<div id="yonghuxingbieEchart1" class="Echart" style="width: 100%;height: 400px;"></div>
						</div>
					</el-collapse-transition>
				</el-card>
			</el-collapse-transition>
		</div>



	</div>
</template>

<script setup>
	import {
		inject,
		nextTick,
		ref,
		getCurrentInstance,
		computed,
		onMounted,
	} from 'vue';
	import {
		useStore
	} from 'vuex';
	const moment = window.moment
	const store = useStore()
	const context = getCurrentInstance()?.appContext.config.globalProperties;
	const projectName = context.$project.projectName
	const user = computed(()=>store.getters['user/session'])
	//权限验证
	const btnAuth = (e,a)=>{
		return context?.$toolUtil.isAuth(e,a)
	}
	const newsList = ref([])
	const newsDialog = ref({
		visible:false,
		detail:{}
	})
	const getNewsList = () => {
		context.$http({
			url: 'news/list',
			method: 'get',
			params: {
				page: 1,
				limit: 10,
				sort: 'id',
				order: 'desc',
			}
		}).then(res => {
			newsList.value = res.data.data.list
			newsList.value.forEach(item => {
				item.imgUrl = context.$config.url + item.picture.split(',')[0]
			})
		})
	}
	const newsDetailClick = (item) => {
		newsDialog.value.detail = item
		newsDialog.value.visible = true
	}
	//获取列表数据
	getNewsList()
	import countTo from '@/components/count-to/vue-countTo.vue';
	const countTypeList = ref({
	})
	const getCountList=()=>{
		countTypeList.value.closeshangpinxinxiCountType = true
		countTypeList.value.hiddenshangpinxinxiCountType = true
		if(btnAuth('shangpinxinxi','首页总数')){
			getshangpinxinxiCount()
		}
		countTypeList.value.closeordersCountType = true
		countTypeList.value.hiddenordersCountType = true
		if(btnAuth('orders','首页总数')){
			getordersCount()
		}
		countTypeList.value.closeyonghuCountType = true
		countTypeList.value.hiddenyonghuCountType = true
		if(btnAuth('yonghu','首页总数')){
			getyonghuCount()
		}
	}
	const shangpinxinxiCount = ref(0)
	const getshangpinxinxiCount = () => {
		context?.$http({
			url:'shangpinxinxi/count',
			method: 'get'
		}).then(res=>{
			shangpinxinxiCount.value = res.data.data
		})
	}
	const ordersCount = ref(0)
	const getordersCount = () => {
		context?.$http({
			url:'orders/count',
			method: 'get'
		}).then(res=>{
			ordersCount.value = res.data.data
		})
	}
	const yonghuCount = ref(0)
	const getyonghuCount = () => {
		context?.$http({
			url:'yonghu/count',
			method: 'get'
		}).then(res=>{
			yonghuCount.value = res.data.data
		})
	}
	const countTypeClick = (e) => {
		countTypeList.value[e] = !countTypeList.value[e]
	}
	//获取总数
	getCountList()
	const cardTypeClick = (e) =>{
		cardTypeList.value[e] = !cardTypeList.value[e]
		setTimeout(()=>{
			getChartList()
		},1000)
	}
	const cardTypeList = ref({
		closeshangpinxinxiChartType1: true,
		hiddenshangpinxinxiChartType1: true,
		closeshangpinxinxiChartType2: true,
		hiddenshangpinxinxiChartType2: true,
		closeshangpinxinxiChartType3: true,
		hiddenshangpinxinxiChartType3: true,
		closeordersChartType1: true,
		hiddenordersChartType1: true,
		closeyonghuChartType1: true,
		hiddenyonghuChartType1: true,
	})
	//判断是否有统计图筛选权限
	const changeStatQuery = (arr)=>{
		if(!arr){	//不传限制条件，默认都可见
			return true
		}
		let role = localStorage.getItem('role')
		for(let x in arr){
			if(arr[x] == role) {
				return true
			}
		}
		return false
	}
	const getshangpinxinxiChart1 = () => {
		nextTick(async ()=>{
			var shangpinleixingEchart1 = echarts.init(document.getElementById("shangpinxinxishangpinleixingEchart1"), null);
			let params = {}
			context?.$http({
				url: "shangpinxinxi/group/shangpinleixing?order=desc",
				method: "get",
				params
			}).then(obj=>{
				let res = obj.data.data
				let xAxis = [];
				let yAxis = [];
				let dataList = []
				for(let i=0;i<res.length;i++){
				    xAxis.push(res[i].shangpinleixing);
				    yAxis.push(parseFloat((res[i].total)));
					dataList.push({
				        value: parseFloat((res[i].total)),
				        name: res[i].shangpinleixing				    })
				}
				var option = {};
				option = {
    title: {
        show:false,
        text: '商品类型统计',
        left: 'center'
    },
    grid:{
        containLabel:true
    },
    tooltip: {
        trigger: 'item',
        formatter: '{b} : {c}'
    },
    dataZoom: [{
        type: 'inside'  // 允许缩放
    }],
    xAxis: {
        data: xAxis.slice(0,12), 
        type: 'category',
        axisLabel: {
        "interval": 0, //强制显示X轴所有名称
        "rotate": 30,
        "width": 120,
        "overflow": "truncate",
        "ellipsis": "..."
        }
    },
    yAxis: {
        type: 'value',
        "minInterval": 1
    },
    series:{
        data: yAxis.slice(0,12), 
        type: 'bar',
        colorBy:'data',
        barMaxWidth: 40 // 只限制最大宽度
    }
}
				shangpinleixingEchart1.clear()
				// 使用刚指定的配置项和数据显示图表。
				shangpinleixingEchart1.setOption(option);
				//根据窗口的大小变动图表
				shangpinleixingEchart1.resize();
			})
		})
	}
	const getshangpinxinxiChart2 = () => {
		nextTick(async ()=>{
			var priceEchart2 = echarts.init(document.getElementById("shangpinxinxipriceEchart2"), null);
			let params = {}
			context?.$http({
				url: `shangpinxinxi/value/shangpinmingcheng/price?order=desc`,
				method: "get",
				params
			}).then(obj=>{
				let res = obj.data.data
				let xAxis = [];
				let yAxis = [];
				let dataList = []
				for(let i=0;i<res.length;i++){
				    xAxis.push(res[i].shangpinmingcheng);
				    yAxis.push(parseFloat((res[i].total)));
					dataList.push({
				        value: parseFloat((res[i].total)),
				        name: res[i].shangpinmingcheng				    })
				}
				var option = {};
				option = {
    title: {
        show:false,
        text: '商品价格统计',
        left: 'center'
    },
    grid:{
        containLabel:true
    },
    tooltip: {
        trigger: 'item',
        formatter: '{b} : {c}'
    },
    dataZoom: [{
        type: 'inside'  // 允许缩放
    }],
    xAxis: {
        data: xAxis.slice(0,12), 
        type: 'category',
        axisLabel: {
        "interval": 0, //强制显示X轴所有名称
        "rotate": 30,
        "width": 120,
        "overflow": "truncate",
        "ellipsis": "..."
        }
    },
    yAxis: {
        type: 'value',
        "minInterval": 1
    },
    series:{
        data: yAxis.slice(0,12), 
        type: 'bar',
        colorBy:'data',
        barMaxWidth: 40 // 只限制最大宽度
    }
}
				priceEchart2.clear()
				// 使用刚指定的配置项和数据显示图表。
				priceEchart2.setOption(option);
				//根据窗口的大小变动图表
				priceEchart2.resize();
			})
		})
	}
	const getshangpinxinxiChart3 = () => {
		nextTick(async ()=>{
			var storeupNumberEchart3 = echarts.init(document.getElementById("shangpinxinxistoreupNumberEchart3"), null);
			let params = {}
			context?.$http({
				url: `shangpinxinxi/value/shangpinmingcheng/storeupNumber?order=desc`,
				method: "get",
				params
			}).then(obj=>{
				let res = obj.data.data
				let xAxis = [];
				let yAxis = [];
				let dataList = []
				for(let i=0;i<res.length;i++){
				    xAxis.push(res[i].shangpinmingcheng);
				    yAxis.push(parseFloat((res[i].total)));
					dataList.push({
				        value: parseFloat((res[i].total)),
				        name: res[i].shangpinmingcheng				    })
				}
				var option = {};
				option = {
    title: {
        show:false,
        text: '收藏数统计',
        left: 'center'
    },
    grid:{
        containLabel:true
    },
    tooltip: {
        trigger: 'item',
        formatter: '{b} : {c}'
    },
    dataZoom: [{
        type: 'inside'  // 允许缩放
    }],
    xAxis: {
        data: xAxis.slice(0,12), 
        type: 'category',
        axisLabel: {
        "interval": 0, //强制显示X轴所有名称
        "rotate": 30,
        "width": 120,
        "overflow": "truncate",
        "ellipsis": "..."
        }
    },
    yAxis: {
        type: 'value',
        "minInterval": 1
    },
    series:{
        data: yAxis.slice(0,12), 
        type: 'bar',
        colorBy:'data',
        barMaxWidth: 40 // 只限制最大宽度
    }
}
				storeupNumberEchart3.clear()
				// 使用刚指定的配置项和数据显示图表。
				storeupNumberEchart3.setOption(option);
				//根据窗口的大小变动图表
				storeupNumberEchart3.resize();
			})
		})
	}
	const getordersChart1 = () => {
		nextTick(async ()=>{
			var totalEchart1 = echarts.init(document.getElementById("orderstotalEchart1"), null);
			let params = {}
			context?.$http({
				url: `orders/value/goodname/total?order=desc`,
				method: "get",
				params
			}).then(obj=>{
				let res = obj.data.data
				let xAxis = [];
				let yAxis = [];
				let dataList = []
				for(let i=0;i<res.length;i++){
				    xAxis.push(res[i].goodname);
				    yAxis.push(parseFloat((res[i].total)));
					dataList.push({
				        value: parseFloat((res[i].total)),
				        name: res[i].goodname				    })
				}
				var option = {};
				option = {
    title: {
        show:false,
        text: '商品销售总价统计',
        left: 'center'
    },
    grid:{
        containLabel:true
    },
    tooltip: {
        trigger: 'item',
        formatter: '{b} : {c}'
    },
    dataZoom: [{
        type: 'inside'  // 允许缩放
    }],
    xAxis: {
        data: xAxis.slice(0,12), 
        type: 'category',
        axisLabel: {
        "interval": 0, //强制显示X轴所有名称
        "rotate": 30,
        "width": 120,
        "overflow": "truncate",
        "ellipsis": "..."
        }
    },
    yAxis: {
        type: 'value',
        "minInterval": 1
    },
    series:{
        data: yAxis.slice(0,12), 
        type: 'bar',
        colorBy:'data',
        barMaxWidth: 40 // 只限制最大宽度
    }
}
				totalEchart1.clear()
				// 使用刚指定的配置项和数据显示图表。
				totalEchart1.setOption(option);
				//根据窗口的大小变动图表
				totalEchart1.resize();
			})
		})
	}
	const getyonghuChart1 = () => {
		nextTick(async ()=>{
			var xingbieEchart1 = echarts.init(document.getElementById("yonghuxingbieEchart1"), null);
			let params = {}
			context?.$http({
				url: "yonghu/group/xingbie?order=desc",
				method: "get",
				params
			}).then(obj=>{
				let res = obj.data.data
				let xAxis = [];
				let yAxis = [];
				let dataList = []
				for(let i=0;i<res.length;i++){
				    xAxis.push(res[i].xingbie);
				    yAxis.push(parseFloat((res[i].total)));
					dataList.push({
				        value: parseFloat((res[i].total)),
				        name: res[i].xingbie				    })
				}
				var option = {};
				option = {
    title:{
        show:false,
        text: '用户性别统计',
        left: 'center'
    },
    legend: {
        orient: 'horizontal',
        type: 'scroll', // 启用滚动条
        left: 'center',
        padding:[20,0,0,0]
    },
    tooltip: {
        trigger: 'item',
        formatter: '{b} : {c} ({d}%)'
    },
    series: [
        {
            left: '10%',
            type: 'pie',
            radius: '55%',
            center: ['50%', '60%'],
            data: dataList.slice(0,12), 
            emphasis: {
                itemStyle: {
                  shadowBlur: 10,
                  shadowOffsetX: 0,
                  shadowColor: 'rgba(0, 0, 0, 0.5)'
                }
            }
        }
    ]
}
				xingbieEchart1.clear()
				// 使用刚指定的配置项和数据显示图表。
				xingbieEchart1.setOption(option);
				//根据窗口的大小变动图表
				xingbieEchart1.resize();
			})
		})
	}
	const getChartList = () => {
		if(btnAuth('shangpinxinxi','首页统计')){
			getshangpinxinxiChart1()
		}
		if(btnAuth('shangpinxinxi','首页统计')){
			getshangpinxinxiChart2()
		}
		if(btnAuth('shangpinxinxi','首页统计')){
			getshangpinxinxiChart3()
		}
		if(btnAuth('orders','首页统计')){
			getordersChart1()
		}
		if(btnAuth('yonghu','首页统计')){
			getyonghuChart1()
		}
	}
	//获取统计图数据
	getChartList()
</script>
<style lang="scss" scoped>
	// 首页盒子
	.home_view {
        background-image: url("http://clfile.zggen.cn/20250728/efa8c4527e0d4b5fa31b9fa123463b16.webp")!important;
	}

	.showIcons {
		transition: transform 0.3s;
		margin-right: 10px;
	}

	.showIcons1 {
		transform: rotate(-180deg);
	}
</style>
<style>
.condition-box {
	display: flex;
	gap: 10px;
	justify-content: center;
}

.condition-box>* {
	max-width: 300px;
}
.home_view .countList {
 
    display: flex;
    flex-wrap: wrap;
    gap: 30px;
}

.home_view .count-item {
    flex: 1;
    min-width: 20%;
    position: relative;
    border-radius: 14px;
}

.home_view .el-card__header {
    display: none;
}

.home_view .count_title {
 font-weight: 400;
font-size: 16px;
color: #000000;
}

.home_view .count_num {
    font-size: 26px;
    font-weight: 700;
    line-height: 60px;
}

.home_view .count-item:before {
    content:'';
    width: 70px;
    height: 70px;
    background-size:100% 100%;
    position: absolute;
    top: 20px;
    right: 20px;
    background-image: url(http://clfile.zggen.cn/20250728/1c5c95ac0e45404ab7f32efd9f0efe8b.webp);
}
.home_view .count-item:nth-child(4n+2):before{
    background-image: url(http://clfile.zggen.cn/20250728/9fb3c22f32b141a8a7b6df52d73a5b60.webp);
}
.home_view .count-item:nth-child(4n+3):before{
    background-image: url(http://clfile.zggen.cn/20250728/afe3f5ea390b48fe960d49997da854d1.webp);
}
.home_view .count-item:nth-child(4n+4):before{
    background-image: url(http://clfile.zggen.cn/20250728/31fbbfc7d08041eeabb48fd4c75f4d5f.webp);
}

.home_view {
    padding: 30px;
    background: #E7EAE9;
}

.home_view .chartList {
    display: flex;
    flex-wrap: wrap;
    gap: 30px;
    margin-top: 30px;
}

.home_view .chart-item {
    flex: 1;
    min-width: 40%;
    border-radius: 16px;
}

.home_view .row3 {
    display: flex;
    margin-top: 30px;
    gap: 30px;
}
.home_view .el-carousel img {
    object-fit: cover;
}

.home_view .el-carousel {
    margin-bottom: 20px;
}
.home_view .chart-title {
     width: 100%;
     font-size: 18px;
     color: #000;
     font-weight: 600;
     margin-bottom: 10px;
     text-align: center;
}
.home_view{
    background: #E7EAE9!important;
    padding:0px;
}
.home_view .el-carousel__container {
    display:none;
}

.home_view .home-calendar {
    flex:1;
    padding:0px;
}

.home_view .home_news {
    flex:1;
}



.home_view .home_news {
    height:450px;
    border-radius:0px;

}

.home_view .countList {
    width:97%;
    margin:auto;
}

.home_view .chartList {
 width:97%;
    margin:auto;

}

.home_view table {
background: #E1F1FF!important;
border-radius: 20px 20px 20px 20px!important;
border:2px solid  #D6E1E7;
}

.home_view .home_news .list {
    height:450px;

       /* 设置容器的固定高度 */
    overflow-y: auto; /* 添加垂直滚动条 */
  
  /* 新增 - 隐藏所有滚动条 */
  scrollbar-width: none; /* Firefox 隐藏滚动条 */
  -ms-overflow-style: none; /* IE/Edge 隐藏滚动条 */
    
}

.home_view .home_news .title {
    flex:1;
    color: #64B0E5;
}



.home_view .item {
flex: 1;  /* 每个元素占容器的一半宽度 */
    box-sizing: border-box;
    background: #E1F1FF!important;
border-radius: 10px 10px 10px 10px!important;
}

.item .row2 div {
    height:60px;
     overflow:hidden!important;        /* 超出的文本隐藏 */
    text-overflow:ellipsis!important; /* 显示省略号 */
}
.home_view .home_news{
    direction: rtl; /* 设置滚动条在左边 */

}

  /* 自定义滚动条样式 */
.home_view .home_news         ::-webkit-scrollbar {
            width: 10px;  /* 垂直滚动条宽度 */
            height: 10px; /* 水平滚动条高度 */
        }

.home_view .home_news        ::-webkit-scrollbar-track {
            background: #FFFFFF; /* 轨道背景 */
            border-radius: 5px;  /* 圆角 */
        }

.home_view .home_news       ::-webkit-scrollbar-thumb {
    background-color: #86DADD !important;
    border-radius: 5px;
    border: 2px solid #86DADD;
}
.home_view td.festival .text {
 
  
    color:#ffffff;

    text-align: center;
    font-style: normal;
    text-transform: none;
}

.home_view .home-calendar table {
padding:0px!important;
}

.home_view .countList {
    margin-bottom:5px!important;
}

.home_view .el-card.is-always-shadow.chart-item {
  background:#F5F9FB!important;
  position: relative!important; /* 使其成为定位容器 */
 
}
.home_view .el-card.is-always-shadow.chart-item::before {
  content: ""; /* 伪元素的内容为空 */
  position: absolute;
  top: 1%;
  right:1%;
  width: 60px; /* 设置 logo 的宽度 */
  height: 60px; /* 设置 logo 的高度 */
  background-image: url('http://clfile.zggen.cn/20250821/936febf422d147259e4171e1f34163a9.png'); /* logo 图片路径 */
  background-size: cover; /* 让图片自适应大小 */
  background-position: center; /* 图片居中 */
}
/* 总数 */

.home_view .el-card.is-always-shadow.count-item {
     border: none!important;
    box-shadow: none!important;
}



.home_view  .count_num {
   order:2!important;
}

.home_view  .count_title {
   order:1!important;
}

.home_view .count_item {
 display: flex;
  flex-direction: column;  /* 改为纵向排列 */
}


.home_view /* .count_item  span{
   color:#fff;
} */

.home_view .countList {}

.home_view .el-card.is-always-shadow.count-item {}

.home_view .el-card__body .count_item .count_title span {
   font-weight: 400;
font-size: 16px;
color: #000000;
}

.home_view .el-card__body .count_item .count_num span {
   font-weight: 700;
font-size: 40px;
color: #FFFFFF;
   color:#000000;
}
.home_view .count-item:before {
    content:'';
    width:30px;
    height: 30px;
        background-size: contain; /* 关键修改：保持图片比例 */
    background-repeat: no-repeat; /* 防止重复 */
    background-position: center; /* 居中显示 */
 
    position: absolute;
    top:8%;
    right:5%;
    
    background-image: url('http://clfile.zggen.cn/20250905/7e7c237b73cc4661bd1cfaefdcbf2bd8.png')!important;
}








/* nb12 */
/* 总数 */

.home_view .count_num span {
    display:block;
    margin-left:20%;

}

.home_view .count_title  span{
    display:block;
    margin-left:10%;
    font-weight: 500;
font-size: 18px!important;
}
.home_view .home_news .title {
    margin-right:auto;
    margin-left:40px;
    width:100px;
    height:40px;
    padding-left:5px;
    padding-right:5px;
    line-height:40px!important;
    background: #00DCE4;
    color:#000000!important;
    border-radius: 5px 5px 5px 5px;
    margin-bottom:20px;
    text-align:center;
}

.row1 {
    display:flex!important;
    flex-direction: row-reverse; /* 反转子项的顺序 */
}

.row2 div{
    text-align:left;
    color: #AAB2BF;
}

.home_view .home_news .list .item {
    background: #EFF3FA!important;
border-radius: 10px 10px 10px 10px!important;
}
.home_view .home_news .item:hover {
    background: #00DCE4 !important;
    border-radius: 10px 10px 10px 10px !important;
    color:#ffffff!important;
}

.home_news .item:hover .row2 div{
    text-align:left;
    color: #ffffff;
}

.home_view .home_news .item:hover .time {
     color: #ffffff;
}



.home_view .home_news {
    background:none;
}

/* 日历 */


.home_view .home-calendar {
     padding:20px!important;
    height:540px;
     background: #F5F9FB!important;
}

.home_view .home-calendar:before{
    display:block;
    height:40px;
    line-height:40px;
  background: #00DCE4;
border-radius: 5px 5px 5px 5px;
    color:#ffffff;
    font-weight: 700;
    
} 


.home_view .header {
  background: #F5F9FB!important;
}

.home_view  table {
 background: #F5F9FB!important;
    border:0px;
}

.home_view tbody td{
background: #FFFFFF;
border-radius: 0px 0px 0px 0px;
border: 0.5px solid #9CA3AF;
}

.home_view td.festival {
    background: #00DCE4!important;
border-radius: 0px 0px 0px 0px;
   
}


.home_view  .header {
      padding-left: 0;
  
}


span.iconfont.icon-gengduo5 {
    background:#AAB2BF;
    color:#ffff;
   
}
.home_view .el-card.is-always-shadow.chart-item {
  position: relative!important; /* 使其成为定位容器 */
}
.home_view .el-card.is-always-shadow.chart-item::before {
  content: ""; /* 伪元素的内容为空 */
  position: absolute;
 top:15px;             /* 紧贴容器顶部 */
left:80px;;          /* 定位到容器水平中心点 */
transform: translateX(-50%); /* 向左移动自身宽度50%，实现完美居中 */
width: 150px;
height: 35px;
background: #00DCE4;
border-radius: 5px 5px 5px 5px;

}
.home_view  {
   padding-top:20px;
}

/* nb20 */
.home_view .el-card.is-always-shadow.count-item {
   background: #DFE3E4;
border-radius: 0px 0px 0px 0px;
}
.home_view .count-item:after{
    content:'';
    width: 68px;
   height: 20px;
    background-size:100% 100%;
    position: absolute;
    top: 70px;
    right: 20px;
    background-image: url(http://clfile.zggen.cn/20250905/055c7b1bc67a4c06addc824057dd5129.png);
}
/* 日历和新闻 */
.row3 {
    overflow: hidden !important;
    margin-top: 0px !important;
    padding-left: 1.5% !important;
    padding-right: 1.5% !important;
    padding-top: 10px;
    width: 100% !important;
    height: auto !important;
    border-radius: 0px 0px 30px 30px;
    border:none;
}
.home_view .home_news {
background: linear-gradient( 135deg, #F2FFAE 0%, #D0DAD3 36%, #C0CCCC 100%);
border-radius: 0px 0px 0px 0px;
height:550px;
}

.home_view .home-calendar{
background: linear-gradient( 135deg, #F2FFAE 0%, #D0DAD3 36%, #C0CCCC 100%)!important;
border-radius: 0px 0px 0px 0px;
height:550px;
}
.home_view .home-calendar:before {
    display: block;
    width: 100% !important;
    height: 40px;
    line-height: 40px;
    background: rgba(255,255,255,0.8);
    border-radius: 5px 5px 5px 5px;
    color: #000000;
    font-weight: 700;
    font-size:26px;
    margin-left: 0px;
    text-align:center;
    margin-bottom:5px;
}
.home_view .header{
 background: rgba(255,255,255,0.8)!important;
    border-radius: 5px 5px 0px 0px;
}
.home_view table{
 background: rgba(255,255,255,0.8)!important;
    border-radius: 0px 0px 5px 5px!important;
}
.home_view tbody td{
    background:none;
    border:none;
}
.home_view td.festival{
    background:none!important;
   
}
.home_view td.festival .text{
     color: rgb(102, 102, 102) !important;
}

.home_view tbody td{
    
}

.home_view td.today .text .new {
background: linear-gradient( 135deg, #F2FFAE 0%, #D0DAD3 52%, #C0CCCC 100%);
border-radius: 50%;
width: 30px;
height: 30px;
line-height:30px;
border: 2px solid #FFFFFF;
}
.home_view .home_news .list {
    border-radius:10px;
    
}
.home_view .home_news .list .item {
    background: rgba(255, 255, 255, 0.8) !important;
    border-radius: 0px !important;
    margin-bottom:0px;
    border-bottom:1px solid #DFE3E4;
}
.home_view .home_news .item:hover .row2 div{
    color:#000!important;
   
}
.home_view .home_news .item:hover .row1 div{
    color:#000!important;
   
}

.home_view .home_news .title {
    margin-right: auto;
    margin-left: auto;
    width: 100%;
    height: 40px;
    padding-left: 0px;
    padding-right: 0px;
    line-height: 40px !important;
    background: rgba(255,255,255,0.8);
    border-radius: 5px 5px 5px 5px;
    margin-bottom:5px;
    margin-top: 20px;
font-weight: 700;
font-size: 26px;
color: #000000;
}

.home_view .el-card.is-always-shadow.chart-item{
  background: linear-gradient(135deg, rgba(242, 255, 174, 0.7) 0%, rgba(208, 218, 211, 0.7) 36%, rgba(192, 204, 204, 0.7) 100%)!important;


}

.home_view .el-card.is-always-shadow.chart-item::before {
    content: "";
    position: absolute;
    top: 15px;
    left: 50%;
    transform: translateX(-50%);
    width: 80%;
    height: 35px;
 background: rgba(255,255,255,0.2);
border-radius: 10px 10px 10px 10px;
    border-radius: 5px 5px 5px 5px;
}


.home_view {
    padding-left:10px;
}
.home-calendar{
  border: 0px solid rgb(238, 238, 238);
  box-shadow: rgba(0, 0, 0, 0.1) 0px 0px 0px;
  margin: 0px auto 30px;
  color: rgb(102, 102, 102);
  width: 30%;
  min-width: 480px;
  font-size: inherit;
  height: auto;
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  padding: 0 30px 30px;
  height: 600px;
}
.home-calendar .header{
  padding: 17px 40px;
  border-color: rgba(126, 96, 16, 0.1);
  flex-wrap: wrap;
  background: #fef7db;
  border-width: 0px 0px 1px;
  display: flex;
  width: 100%;
  border-style: solid;
  justify-content: space-between;
  height: auto;
}
.home-calendar .header .btn{
  cursor: pointer;
  border: 0px solid rgb(153, 153, 153);
  padding: 0px 0px 0px 12px;
  align-items: center;
  color: rgb(102, 102, 102);
  border-radius: 4px;
  display: flex;
  width: auto;
  font-size: inherit;
  justify-content: center;
  order: 2;
}
.home-calendar .header .title{
  padding: 0px 10px;
  font-size: 24px;
  align-items: center;
  justify-content: center;
  display: flex;
  color: rgb(51, 51, 51);
}
.home-calendar table{
  width: 100%;
  padding: 0px 0px 20px;
  height: auto;
}
.home-calendar tbody,.home-calendar thead{
  width: 100%;
}
.home-calendar tr{
  width: 100%;
  align-items: center;
  justify-content: center;
  display: flex;
}
.home-calendar th{
  align-items: center;
  flex: 1;
  display: flex;
  line-height: 50px;
  justify-content: center;
}
.home-calendar td{
  cursor: pointer;
  padding: 6px 12px 12px;
  flex: 1;
  display: flex;
  justify-content: center;
  text-align: center;
}

.home-calendar .header .btn.lastYear,.home-calendar .header .btn.nextYear {
    display: none;
}

.home-calendar .btn.lastMonth {
    margin-left: auto;
}

.home-calendar:before {
    content: '日历';
    font-size: 22px;
    color: #555;
    line-height: 60px;
}

.home-calendar table {
    background: #fef7db;
}

.home-calendar .header .btn .text {
    display: none;
}

.home-calendar .lastMonth .iconfont {
    transform: rotate(180deg);
}

.home-calendar .iconfont {
    font-size: 28px;
    background: #fff;
    border-radius: 50%;
}
.home_news {
    padding: 0 30px 30px;
    background: #fff;
    border-radius: 16px;
    height: 600px;
}

.home_news .title {
    font-size: 22px;
    line-height: 60px;
}

.home_news .list {
    overflow: auto;
    height: 500px;
}

.home_news .item {
    background: #fef7db;
    margin-bottom: 20px;
    padding: 20px;
    border-radius: 10px;
}

.home_news .row1 {
    display: flex;
    justify-content: space-between;
}

.home_news .t1 {
    font-size: 18px;
}

.home_news .time {
    font-size: 14px;
    color: #999;
}

.home_news .row2 {
    color: #666;
    margin-top: 10px;
}
</style>