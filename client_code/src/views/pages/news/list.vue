<template>
    <div class="news-page">
        <div class="breadcrumb-wrapper" style="width: 100%;">
            <div class="bread_view">
                <el-breadcrumb separator="" class="breadcrumb">
                    <el-breadcrumb-item class="first_breadcrumb" :to="{ path: '/' }">首页</el-breadcrumb-item>
                    <el-breadcrumb-item class="second_breadcrumb" v-for="(item,index) in breadList" :key="index">{{item.name}}</el-breadcrumb-item>
                </el-breadcrumb>
            </div>
        </div>

        <div class="list_search">
			<div class="search_view">
				<div class="search_label">
					标题：
				</div>
				<div class="search_box">
					<el-input class="search_inp" v-model="searchQuery.title" placeholder="标题" clearable></el-input>
				</div>
			</div>
			<div class="search_btn_view">
				<el-button class="search_btn" type="primary" @click="searchClick">搜索</el-button>
			</div>
		</div>


<div class="list">

	<template v-for="(item,index) in list">
		<div class="item" @click="newsDetail(item.id)">
            <div class="centerdiv">
                	<div class="imgbox"><img :src="item.imgUrls[0]" alt=""></div>
			<div class="content">
                   <div class="time">{{moment(item.addtime).format('YYYY-MM-DD')}}</div>
              
                			<div class="title text-one-row">{{item.title}}</div>
           
				<div class="intro text-two-row">{{item.introduction}}</div>
                
                 <div class="intonewbtn"><span>新闻详情</span> </div>
				  
			</div>
                </div>
		
		</div>
	</template>

</div>
		<el-pagination
			background
			:layout="layouts.join(',')"
			:total="total"
			:page-size="listQuery.limit"
            v-model:current-page="listQuery.page"
			prev-text="《"
			next-text="》"
			:hide-on-single-page="true"
			@size-change="sizeChange"
			@current-change="currentChange"/>


    </div>
    <formModel ref="formModelRef"></formModel>
</template>

<script setup>
    const moment = window.moment
	import formModel from './formModel'
	import {
		ref,
		nextTick,
        computed,
		getCurrentInstance
	} from 'vue';
	import {
		useRoute,
		useRouter
	} from 'vue-router'
    import {
        useStore
    } from 'vuex';
    const store = useStore()
    const user = computed(()=>store.getters['user/session'])
	const context = getCurrentInstance()?.appContext.config.globalProperties;
    const baseUrl = ref(context.$config.url)
	//基础信息
	const tableName = 'news'
	const formName = '商品资讯'
	const router = useRouter()
	const route = useRoute()
	//基础信息
    const breadList = ref([{
        name: formName
    }])
	//权限验证
	const btnAuth = (e, a) => {
		return context?.$toolUtil.isAuth(e, a)
	}
	const list = ref([])
	const listLoading = ref(false)
	const listQuery = ref({
		page: 1,
		limit: 10,
		sort: 'addtime',
		order: 'desc'
	})
	const searchQuery = ref({})
	//分页
	const layouts = ref(["total","prev","pager","next","sizes"])
	const total = ref(0)
	const sizeChange = (size) => {
		listQuery.value.limit = size
		getList()
	}
	const currentChange = (page) => {
		listQuery.value.page = page
		getList()
	}
	//分页
	const searchClick = () => {
		listQuery.value.page = 1
		getList()
	}
	const getList = () => {
		listLoading.value = true
		let params = JSON.parse(JSON.stringify(listQuery.value))
		if (searchQuery.value.title && searchQuery.value.title != '') {
			params['title'] = `%${searchQuery.value.title}%`
		}
		context?.$http({
			url: `news/list`,
			method: 'get',
			params: params
		}).then(res => {
			listLoading.value = false
			list.value = res.data.data.list
			total.value = res.data.data.total
            list.value.forEach(item=>{
                let urls = item.picture.split(',')
                item.imgUrls = urls.map(url=>{
                    if(url && url.substr(0,4)=='http'){
                        return url
                    }else{
                        return baseUrl.value+url
                    }
                })
            })
		})
	}
	//判断是否从个人中心跳转
	const centerType = ref(false)
	//返回
	const backClick = () => {
		router.push(`/index/${context?.$toolUtil.storageGet('frontSessionTable')}Center`)
	}
	const init = () => {
		if (route.query.centerType) {
			centerType.value = true
		}
		getList()
        nextTick(()=>{
            if(route.query.id){
                newsDetail(route.query.id)
            }
        })
	}
	//定义弹窗
	const formModelRef = ref(null)
	const newsDetail = (id = null) => {
		if (id) {
			formModelRef.value.init(id)
		}
	}
	init()
</script>
<style lang="scss">
.news-page {
    width: 100%;
    margin: 0px auto 20px auto;
    padding: 0;
    background:#F4F4F4;
}


.news-page .list_search {

    display: flex;
    align-items: center;
    padding: 10px;
    justify-content:space-around;
}
.news-page .list_search .search_view {
    display: flex;
    align-items: center;
}


.news-page .list_search .search_btn_view{
    margin: 0 0 0 10px;
}
.news-page .list_search .search_btn_view .search_btn{
    width: 100px;
    height: 44px;
    line-height: 44px;
    background:var(--theme);
    padding: 0 20px;
    border: 0;
    color: #fff;
}


.news-page .categorys {
    display: flex;
    gap: 20px;
    padding: 20px 0;
}




.news-page .list {
    width: calc(100% + 20px);   
    display: flex;
    flex-wrap: wrap;
    margin: 20px auto 0 -10px;
}

.news-page .list .item .imgbox {
    margin-right: 20px;
  
}
.news-page .list .item .imgbox img {
    width: 230px;
    height: 200px;
    object-fit: cover;
    border-radius:20px
}

.news-page .list .item .content .title {
    font-size: 16px;
    line-height: 24px;
}
.news-page .list .item .content .intro {
    font-size: 14px;
    color: #666;
    margin: 5px 0 0 0;
}
.news-page .list .item .content .time {
    text-align: left;
    font-size: 14px;
    color: #666;
    line-height: 24px;
    margin: 5px 0 0 0;
}




.news-page .hot-title span{
    font-size: 26px;
    padding-top:50px;
}


.news-page .hot-item img {
    width:40%;
    height: 120px;
    object-fit: cover;
    border-radius: 20px;
}

.news-page .hot-item-title {
    font-size: 16px;
    text-align: center;
}

.news-page .hot-item-intro {
    color: #666;
}

.news-page .hot-item-content {
    padding: 4px 10px;
}
.news-page .swiper-button-prev{
   color: var(--theme);
   top:40%;
}
.news-page .swiper-button-next{
   color: var(--theme);
   top:40%;
}



.news-page .list_search{
    background: none;
border-radius: 20px 20px 20px 20px;
}
.news-page .list_search .search_view{
    width:80%;
}
.news-page .search_view .search_box .search_inp .el-input__wrapper{
    width:100%!important;
}

.news-page .search_view .search_label{
    display:none;
}
.news-page .search_view .search_box{
    width:100%;
}

.news-page .categorys {
    margin:20px 0;
   background: none;
border-radius: 10px 10px 10px 10px; 
padding:20px!important;
}
.news-page .category{
    background:none;
    box-shadow:none;
}
.news-page .category {
    
    padding: 6px 20px;
    text-align: center;
   
    border-radius: 0px;
background: #DCDCDC;
}
.news-page .category.active {
    background: var(--theme);
    color: #fff;
}
.news-page .list .item .content .title{
    display:inline-block;
    width:80%;
 font-weight: 700;
font-size: 18px;
color: #000000;
}
.news-page .list .item .content .time{
    display:inline-block;
    width:100%;
    float:left;
 
color: #585858;
}

.news-page .content {
    padding-left:30px!important;
    position:relative;
}






.news-page .el-pagination>.is-first{
    color:#000000;
}

.news-page button.btn-prev {
    width: 40px;
height:40px;
background: #FFFFFF!important;
    border-radius:50%;
border: 1px solid #D5D5D5;
color:#000000!important;
}

.news-page li.number {
     width: 40px;
height: 40px;
background: #FFFFFF!important;
border-radius: 5px 5px 5px 5px;
border: 1px solid #D5D5D5;
}

.news-page li.is-active.number {
color:#FFFFFF!important;
background:var(--theme)!important;
border-radius: 5px 5px 5px 5px;
border: 1px solid #D5D5D5;
}

.news-page button.btn-next {
    width: 40px;
height: 40px;
background: #FFFFFF!important;
border-radius: 50%;
border: 1px solid #D5D5D5;
color:#000000!important;
  
}

.news-page .breadcrumb-wrapper {
        width:86%!important;
    margin-left:auto;
    margin-right:auto;
}

.news-page .list_search {
 width:86%!important;
    margin-left:auto;
    margin-right:auto;
}

.news-page .categorys {
 width:86%!important;
    margin-left:auto!important;
    margin-right:auto!important;
}

.news-page .list {
 width:86%!important;
    margin-left:auto!important;
    margin-right:auto!important;
}




.news-page .news_hot_view {
 width:100%!important;
    padding:20px 7%;
  
    background:#FFFFFF;
}

.news-page .hot-title span{
margin-top:50px!important;    
margin-left:15px;
    position:relative;
font-weight: 900;

color:var(--theme);
 border-bottom:4px solidvar(--theme);   
}


.news-page .swiper-button-prev {
    display:none;
}

.news-page .swiper-button-next {
    display:none;
}





.news-page .hot-item-content {
background: none;
border-radius: 10px 10px 10px 10px;
margin-top:10px;
color:#000000;
width:60%;
    display:flex;
    flex-direction:column;
    align-items: center;
}

.news-page .hot-item-intro.text-two-row {
color:#000000;
}
.news-page .text-two-row {
   
    -webkit-line-clamp: 1;
}

.news-page .swiper-slide.slide:hover{

box-shadow: 0px 4px 10px 0px var(--theme);
}






.news-page .list .item{
 
}








.news-page .el-pager,.news-page  .el-pager li{
    border-radius:50%!important;
    color: #000000;
}
.news-page .el-select__wrapper{
    border-radius:25px;
}




.news-page .swiper-wrapper{
    padding:20px;
    box-shadow:none;
    border:none;
}


.news-page .hot-item {
    display:flex;
    flex-wrap:nowrap;
}



.news-page .list .item .content {
    width: 100%;
    padding: 20px;
    flex:1;
    gap:30px;
    display:flex;
    flex-direction:column;
    flex-wrap:wrap;
    justify-content:space-around;
}

.news-page .intonewbtn span {
    display:block;
    width: 123px;
height: 30px;
background: var(--theme);
border-radius: 5px 5px 5px 5px;
    color:#FFFFFF;
    text-align:center;
    line-height:30px;
}

.news-page .el-pagination {
    display: flex;
    justify-content: center;
    padding: 30px 7% 30px 0px;
    
}










.news-page .centerdiv {
    width:100%;
    display:flex;
    align-items:center;
    padding:20px;
    border-radius: 50px 50px 50px 0px;
border: 2px solid #458C7A;
}

.news-page .list .item {
    width:100%;
    display: flex;
    flex-wrap: wrap;
    margin: 0px;
    padding: 10px;
    margin-bottom:20px;
    cursor: pointer;
    background: #FFFFFF;
box-shadow: 0px 0px 10px 0px rgba(0,0,0,0.3);
border-radius: 50px 50px 50px 0px;

}


.hot-item2 {
    display: flex;
    flex-wrap: nowrap;
    border-radius: 50px 50px 50px 0px;
border: 2px solid #458C7A;
    padding:15px;
}

.news-page .swiper-slide.slide {
width:350px!important;
background: #FFFFFF;
box-shadow: 0px 0px 10px 0px rgba(0,0,0,0.3);
border-radius: 50px 50px 50px 0px;
padding:20px;
cursor:pointer;
}
.news-page .hot-title {
    font-size: 26px;
    color: var(--theme);
    text-align: center;
    font-weight: 500;
    background:url('http://clfile.zggen.cn/20251022/e38740fd61084dddb04bbd89341bb04e.png')no-repeat center;
    
}
</style>