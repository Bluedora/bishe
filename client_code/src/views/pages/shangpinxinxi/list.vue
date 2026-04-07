<template>
    <div class="list-page">
        <div class="breadcrumb-wrapper" style="width: 100%;">
            <div class="bread_view">
                <el-breadcrumb separator="" class="breadcrumb">
                    <el-breadcrumb-item class="first_breadcrumb" :to="{ path: '/' }">首页</el-breadcrumb-item>
                    <el-breadcrumb-item class="second_breadcrumb" v-for="(item,index) in breadList" :key="index">{{item.name}}</el-breadcrumb-item>
                </el-breadcrumb>
            </div>
            <div class="back_view" v-if="centerType">
                <el-button class="back_btn" @click="backClick">返回</el-button>
            </div>
        </div>
		<div class="list_search">
			<div class="search_view">
				<div class="search_label">
					商品名称：
				</div>
				<div class="search_box">
					<el-input class="search_inp" v-model="searchQuery.shangpinmingcheng" placeholder="商品名称"
						clearable>
					</el-input>
				</div>
			</div>
			<div class="search_btn_view">
				<el-button class="search_btn" @click="searchClick">搜索</el-button>
				<el-button class="add_btn" v-if="btnAuth('shangpinxinxi','新增')" @click="addClick">新增</el-button>
			</div>
            <div class="chartBtn-row">
                <el-button class="chart_btn" type="warning" @click="echartClick1" v-if="btnAuth('shangpinxinxi','商品类型统计')">
                    商品类型统计
                </el-button>
                <el-button class="chart_btn" type="warning" @click="echartClick2" v-if="btnAuth('shangpinxinxi','商品价格统计')">
                    商品价格统计
                </el-button>
                <el-button class="chart_btn" type="warning" @click="echartClick3" v-if="btnAuth('shangpinxinxi','收藏数统计')">
                    收藏数统计
                </el-button>
            </div>
		</div>

        <div class="sort-wrapper">
            <el-button class="item price" @click="sortClick('price')" :class="{active:sortType=='price'}">
                <el-icon class="icon" v-if="sortType!='price'"><DCaret /></el-icon>
                <el-icon class="icon desc" v-else-if="sortOrder=='desc'"><SortDown /></el-icon>
                <el-icon class="icon asc" v-else><SortUp /></el-icon>
                价格
            </el-button>
            <el-button class="item storeup" @click="sortClick('storeupNumber')" :class="{active:sortType=='storeupNumber'}">
                <el-icon class="icon" v-if="sortType!='storeupNumber'"><DCaret /></el-icon>
                <el-icon class="icon desc" v-else-if="sortOrder=='desc'"><SortDown /></el-icon>
                <el-icon class="icon asc" v-else><SortUp /></el-icon>
                收藏数
            </el-button>
        </div>

		<div class="category_view">
			<div class="category" :class="categoryIndex==-1?'categoryActive':''" @click="categoryClick(-1)">全部
			</div>
			<div class="category" :class="categoryIndex==index?'categoryActive':''"
				v-for="(item,index) in categoryList" :key="index" @click="categoryClick(index)">{{item}}</div>
		</div>

                <div class="data_view">
<div class="item" v-for="(item,index) in list" @click.stop="detailClick(item.id)">
    <div class="centerdiv">
         
      <div class="img_box">
        
        <img :src="item.imgUrls[0]" @click.stop="preViewClick(item.imgUrls[0])">
      </div>
  
  <div class="content">
                            <div class="data_title">
                                <span>
                                    商品名称：{{item.shangpinmingcheng}}
                                </span>
                            </div>
                            <div class="data_title">
                                <span>
                                    {{item.shangpinleixing}}
                                </span>
                            </div>
                            <div class="data_title">
                                <span>
                                    {{item.shangpinjianjie}}
                                </span>
                            </div>

    <div class="data_price"><span>￥</span><span>{{item.price}}</span></div>
    <div class="count-row">

                                <div class="data_collect" v-if="item.storeupNumber">
                                    <span class="iconfont icon-likeline4"></span>
                                    <div class="collect_num">{{item.storeupNumber}}</div>
                                </div>


    </div>
  </div>
    </div>
 
</div>
                </div>

				<el-pagination
					background
					:layout="layouts.join(',')"
					:total="total"
					:page-size="listQuery.limit"
                    v-model:current-page="listQuery.page"
					prev-text="<<"
					next-text=">>"
					:hide-on-single-page="false"
					@size-change="sizeChange"
					@current-change="currentChange"/>


    </div>

    <el-dialog v-model="preViewVisible" :title="'查看大图'" width="40%" destroy-on-close>
        <div style="text-align:center">
            <img :src="preViewUrl" style="max-width: 100%;" alt="">
        </div>
    </el-dialog>
    <!-- 统计图弹窗 -->
    <el-dialog v-model="echartVisible" modal-class="chart-dialog-modal" class="chart-dialog" title="统计图" width="70%">
        <el-tabs v-model="echartActive" class="demo-tabs" @tab-change="echartTabClick" type="card">
            <el-tab-pane label="商品类型统计" name="1" v-if="btnAuth('shangpinxinxi','商品类型统计')"></el-tab-pane>
            <el-tab-pane label="商品价格统计" name="2" v-if="btnAuth('shangpinxinxi','商品价格统计')"></el-tab-pane>
            <el-tab-pane label="收藏数统计" name="3" v-if="btnAuth('shangpinxinxi','收藏数统计')"></el-tab-pane>
        </el-tabs>
        <div v-if="echartActive==1" class="chart-wrapper">
            <div class="chart" id="shangpinleixingEchart1" style="width:100%;height:600px;"></div>
        </div>
        <div v-if="echartActive==2" class="chart-wrapper">
            <div class="chart" id="priceEchart2" style="width:100%;height:600px;"></div>
        </div>
        <div v-if="echartActive==3" class="chart-wrapper">
            <div class="chart" id="storeupNumberEchart3" style="width:100%;height:600px;"></div>
        </div>
        <template #footer>
            <span class="formModel_btn_box">
                <el-button class="cancel_btn" @click="echartVisible=false">关闭</el-button>
            </span>
        </template>
    </el-dialog>
</template>

<script setup>
	import {
		ref,
		getCurrentInstance,
		nextTick,
        computed,
        inject,
	} from 'vue';
    const moment = window.moment
	import {
		useRoute,
		useRouter
	} from 'vue-router';
    import {
        useStore
    } from 'vuex';
    const store = useStore()
    const user = computed(()=>store.getters['user/session'])
	const context = getCurrentInstance()?.appContext.config.globalProperties;
	const router = useRouter()
	const route = useRoute()
    const baseUrl = ref(context.$config.url)
	//基础信息
	const tableName = 'shangpinxinxi'
	const formName = '商品信息'
	//基础信息
	const breadList = ref([{
		name: formName
	}])
	const list = ref([])
	const listQuery = ref({
		page: 1,
		limit: 10
	})
	const total = ref(0)
	const listLoading = ref(false)
	//权限验证
	const btnAuth = (e,a)=>{
		if(centerType.value){
			return context?.$toolUtil.isBackAuth(e,a)
		}else{
			return context?.$toolUtil.isAuth(e,a)
		}
	}
	const addClick = () => {
		router.push('/index/shangpinxinxiAdd')
	}
	//判断是否从个人中心跳转
	const centerType = ref(false)
	//返回
	const backClick = () => {
		router.push(`/index/${context?.$toolUtil.storageGet('frontSessionTable')}Center`)
	}
	//搜索
	const searchQuery = ref({})
	//下拉列表
	const searchClick = async() => {
		listQuery.value.page = 1
		getList()
	}
	//分页
	const layouts = ref(["total","prev","pager","next","sizes"])
	const sizeChange = (size) => {
		listQuery.value.limit = size
		getList()
	}
	const currentChange = (page) => {
		listQuery.value.page = page
		getList()
	}
	//分页
    const sortType = ref('')
    const sortOrder = ref('')
    const sortClick = (type)=>{
        if(sortType.value==type && sortOrder.value=='asc'){
            sortType.value = ''
            sortOrder.value = ''
        }else if(sortType.value==type && sortOrder.value=='desc'){
            sortOrder.value = 'asc'
        }else{
            sortType.value = type
            sortOrder.value = 'desc'
        }
        getList()
    }
	//列表
	const getList = (obj) => {
		listLoading.value = true
		let params = JSON.parse(JSON.stringify(listQuery.value))
        if(!centerType.value) {
            params.isShelves = 1
        }
		if (categoryIndex.value != -1) {
			params.shangpinleixing = categoryList.value[categoryIndex.value]
		}
		if(searchQuery.value.shangpinmingcheng&&searchQuery.value.shangpinmingcheng!=''){
			params.shangpinmingcheng = '%' + searchQuery.value.shangpinmingcheng + '%'
		}
        if(sortType.value){
            params['sort'] = sortType.value
            params['order'] = sortOrder.value
        }
		context?.$http({
			url: `${tableName}/${centerType.value?'page':'list'}`,
			method: 'get',
			params: params
		}).then(res => {
			listLoading.value = false
			list.value = res.data.data.list
			total.value = Number(res.data.data.total)
            list.value.forEach(item=>{
                if(item.shangpintupian!=null){
                    item.imgUrls = item.shangpintupian.split(',').map(url=> {
                        if(url && url.substr(0,4)=='http'){
                            return url
                        }else{
                            return baseUrl.value + url
                        }
                    })
                }else{
                    item.imgUrls = []
                }
            })
		})
	}
	//分类
	const categoryList = ref([])
	const categoryIndex = ref(-1)
	const getCategoryList = () => {
		context?.$http({
			url: 'option/shangpinleixing/shangpinleixing',
			method: 'get',
		}).then(res => {
			categoryList.value = res.data.data
		})
	}
	const categoryClick = (index) => {
		listQuery.value.page = 1
		categoryIndex.value = index
		getList()
	}
	const detailClick = (id) => {
		router.push(`${tableName}Detail?id=` + id + (centerType.value?'&&centerType=1':''))
	}
	//下载文件
	const download = (file) =>{
		if(!file){
			context?.$toolUtil.message('文件不存在','error')
		}
		const a = document.createElement('a');
		a.style.display = 'none';
		a.setAttribute('target', '_blank');
		file && a.setAttribute('download', file);
		a.href = context?.$config.url + file;
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
	}
	// 查看大图
	const preViewUrl = ref('')
	const preViewVisible = ref(false)
	const preViewClick = (url) =>{
		preViewUrl.value = url
		preViewVisible.value = true
	}
    const isShelvesDisabled = (row)=>{
        if(!centerType.value) {
            return false
        }
        let pubPeople = 'shangjiazhanghao'
        if(store.getters['user/username'] == row[pubPeople]) {
            return true
        }
        return false
    }
    const isShelvesChange = (e,row)=>{
        context.$http.post('${tableName}/update',row)
    }
	//判断是否有统计图筛选权限
	const changeStatQuery = (arr)=>{
		if(!arr){
			return true
		}
		let role = localStorage.getItem('frontRole')
		for(let x in arr){
			if(arr[x] == role) {
				return true
			}
		}
		return false
	}
	// 统计图1
	const echartVisible = ref(false)
	const echartClick1 = ()=>{
		if(!route.path.endsWith('Analysis')){
			echartActive.value = '1'
			echartVisible.value = true
		}
		nextTick(async ()=>{
			let dom = document.getElementById("shangpinleixingEchart1")
			if(!dom)return
			var shangpinleixingEchart1 = echarts.init(dom, null);
			let params = {}
			context.$http({
				url: `${tableName}/group/shangpinleixing?order=desc`,
				method: 'get',
				params
			}).then(res=>{
				let obj = res.data.data
				let xAxis = [];
				let yAxis = [];
				let dataList = []
				for(let i=0;i<obj.length;i++){
				    xAxis.push(obj[i].shangpinleixing);
				    yAxis.push(parseFloat((obj[i].total)));
                    dataList.push({
				        value: parseFloat((obj[i].total)),
				        name: obj[i].shangpinleixing				    })
				}
				var option = {};
				option = {
    grid:{
        containLabel:true
    },
    dataZoom: [{
        type: 'inside',
    }],
    tooltip: {
        trigger: 'item',
        formatter: '{b} : {c}'
    },
    xAxis: {
        data: xAxis,
        type: 'category',
    },
    yAxis: {
        type: 'value'
    },
    series:{
        data: yAxis,
        type: 'bar'
    }
}
				// 使用刚指定的配置项和数据显示图表。
				shangpinleixingEchart1.setOption(option);
				  //根据窗口的大小变动图表
				window.onresize = function() {
				    shangpinleixingEchart1.resize();
				};
			})
		})
	}
	// 统计图2
    const echartActive = ref('1')
    const echartTabClick = () =>{
		if(echartActive.value==1){
			echartClick1()
		}
		else if(echartActive.value==2){
			echartClick2()
		}
		else if(echartActive.value==3){
			echartClick3()
		}
	}
	const echartClick2 = ()=>{
		if(!route.path.endsWith('Analysis')){
			echartActive.value = '2'
			echartVisible.value = true
		}
		nextTick(async ()=>{
			let dom = document.getElementById("priceEchart2")
			if(!dom)return
			var priceEchart2 = echarts.init(dom, null);
			let params = {}
			context.$http({
				url: `${tableName}/value/shangpinmingcheng/price?order=desc`,
				method: 'get',
				params
			}).then(res=>{
				let obj = res.data.data
				let xAxis = [];
				let yAxis = [];
				let dataList = []
				for(let i=0;i<obj.length;i++){
				    xAxis.push(obj[i].shangpinmingcheng);
				    yAxis.push(parseFloat((obj[i].total)));
                    dataList.push({
				        value: parseFloat((obj[i].total)),
				        name: obj[i].shangpinmingcheng				    })
				}
				var option = {};
				option = {
    grid:{
        containLabel:true
    },
    dataZoom: [{
        type: 'inside',
    }],
    tooltip: {
        trigger: 'item',
        formatter: '{b} : {c}'
    },
    xAxis: {
        data: xAxis,
        type: 'category',
    },
    yAxis: {
        type: 'value'
    },
    series:{
        data: yAxis,
        type: 'bar'
    }
}
				// 使用刚指定的配置项和数据显示图表。
				priceEchart2.setOption(option);
				  //根据窗口的大小变动图表
				window.onresize = function() {
				    priceEchart2.resize();
				};
			})
		})
	}
	// 统计图3
	const echartClick3 = ()=>{
		if(!route.path.endsWith('Analysis')){
			echartActive.value = '3'
			echartVisible.value = true
		}
		nextTick(async ()=>{
			let dom = document.getElementById("storeupNumberEchart3")
			if(!dom)return
			var storeupNumberEchart3 = echarts.init(dom, null);
			let params = {}
			context.$http({
				url: `${tableName}/value/shangpinmingcheng/storeupNumber?order=desc`,
				method: 'get',
				params
			}).then(res=>{
				let obj = res.data.data
				let xAxis = [];
				let yAxis = [];
				let dataList = []
				for(let i=0;i<obj.length;i++){
				    xAxis.push(obj[i].shangpinmingcheng);
				    yAxis.push(parseFloat((obj[i].total)));
                    dataList.push({
				        value: parseFloat((obj[i].total)),
				        name: obj[i].shangpinmingcheng				    })
				}
				var option = {};
				option = {
    grid:{
        containLabel:true
    },
    dataZoom: [{
        type: 'inside',
    }],
    tooltip: {
        trigger: 'item',
        formatter: '{b} : {c}'
    },
    xAxis: {
        data: xAxis,
        type: 'category',
    },
    yAxis: {
        type: 'value'
    },
    series:{
        data: yAxis,
        type: 'bar'
    }
}
				// 使用刚指定的配置项和数据显示图表。
				storeupNumberEchart3.setOption(option);
				  //根据窗口的大小变动图表
				window.onresize = function() {
				    storeupNumberEchart3.resize();
				};
			})
		})
	}
	const init = async() => {
		if(route.query.centerType){
			centerType.value = true
		}
        if(context.$toolUtil.storageGet('frontToken') && !user.value.id){
            await store.dispatch("user/getSession")
        }
		getCategoryList()
		getList()
	}
	init()
</script>
<style lang="scss" scoped>
.condition-box {
    display: flex;
    gap: 10px;
    justify-content: center;
}
.condition-box>* {
    max-width: 300px;
}
</style>