<template>
    <div class="home_box">



			<!-- 商品信息推荐 -->
            <div class="recomList_view">
<div class="tableName"><span>商品信息推荐</span></div>
<div class="list">
    <div v-for="(item,index) in shangpinxinxiRecomList" @click="detailClick('shangpinxinxi',item.id)" class="item" style="cursor: pointer;">
        <div class="tuijiandiv">
                 <img v-if="item.imgUrls" :src="item.imgUrls[0]" alt="">
        <div class="content">
          
<div class="title">商品名称：{{item.shangpinmingcheng}}</div>
<div class="title">{{item.shangpinleixing}}</div>
<div class="title">{{item.shangpinjianjie}}</div>

             <div class="num-row">

<div class="storeupnum">
	<span class="iconfont icon-likeline4"></span>
	<div class="num">{{item.storeupNumber}}</div>
</div>


            </div>
            <div class="pricenumdiv">
<div class="price"><span class="unit">￥</span><span class="number">{{item.price}}</span></div>
           
            </div>
           
       
        </div>
        </div>
   
    </div>
</div>
<div class="more" @click="moreClick('shangpinxinxi')" style="cursor: pointer;"><span>更多 ></span></div>
            </div>


			<!-- 商品资讯 -->
			<div class="newsList_view">
<div class="tableName"><span>商品资讯</span></div>
<div class="list">
        <template v-for="(item,index) in newsList">
            <div v-if="index>0" class="item" @click="newsDetailClick(item)" style="cursor: pointer;">
               <div class="newcenter">
                    <div class="imgbox">
                   <img :src="item.imgUrls[0]" >
                </div>
   <div class="newright">
                     <div class="infobox">
                    <div class="date">{{moment(item.addtime).format('YYYY-MM-DD')}}</div>
                    <div class="neirong">
                     <div class="title">{{item.title}}</div>
                   <div class="intro text-two-row">{{item.introduction}}</div>
                    </div>
                  
                   
                </div>
                <div class="intonewbtn"> <span>新闻详情</span></div> 
                </div>
                
                   
               </div>
              
             
            </div>
        </template>
        <div class="more" @click="moreClick('news')" style="cursor: pointer"><span>查看更多 ></span></div>
</div>

			</div>



    </div>
    <formModel ref="newsFormModelRef"></formModel>
</template>

<script setup>
	import {
		ref,
        computed,
		getCurrentInstance
	} from 'vue';
    const moment = window.moment
	import {
		useRouter
	} from 'vue-router';
    import {
        useStore
    } from 'vuex';
    const store = useStore()
    const user = computed(()=>store.getters['user/session'])
	const context = getCurrentInstance()?.appContext.config.globalProperties;
	const router = useRouter()
    const baseUrl = ref(context.$config.url)
	//商品信息推荐
	const shangpinxinxiRecomCategorys = ref([])
	const shangpinxinxiRecom_index = ref(-1)
	const getshangpinxinxiRecomCategorys = () => {
		context?.$http({
			url: 'option/shangpinleixing/shangpinleixing',
			method: 'get',
		}).then(res => {
			shangpinxinxiRecomCategorys.value = res.data.data
            shangpinxinxiRecomCategorys.value = shangpinxinxiRecomCategorys.value.splice(0,10)
		})
	}
	getshangpinxinxiRecomCategorys()
	const shangpinxinxiRecomCategoryChange = (index)=>{
		shangpinxinxiRecom_index.value = index
		getshangpinxinxiRecomList()
	}
	const shangpinxinxiRecomList = ref([])
	const getshangpinxinxiRecomList = () => {
		let autoSortUrl = 'shangpinxinxi/autoSort'
		if(context?.$toolUtil.storageGet('frontToken')){
			autoSortUrl = "shangpinxinxi/autoSort2"
		}
		let params = {
			page: 1,
			limit: 10,
            isShelves: 1,
		}
		if(shangpinxinxiRecom_index.value>=0){
            params.shangpinleixing = shangpinxinxiRecomCategorys.value[shangpinxinxiRecom_index.value]
		}
		context?.$http({
			url: autoSortUrl,
			method: 'get',
			params: params
		}).then(res => {
			shangpinxinxiRecomList.value = res.data.data.list
			shangpinxinxiRecomList.value.forEach(item=>{
				if(item.shangpintupian!=null){
					item.imgUrls = item.shangpintupian.split(',').map(item=>(isHttp(item)?'':context.$config.url)+item)
				}else{
                    item.imgUrls = []
                }
			})
		})
	}
	//商品资讯弹窗
	import formModel from './news/formModel'
	const newsFormModelRef = ref(null)
	//商品资讯
	const newsList = ref([])
	const getNewsList = () => {
		context?.$http({
			url: 'news/list',
			method: 'get',
			params:{
				page:1,
				limit: 9,
                sort:'id',
                order:'desc',
			}
		}).then(res=>{
			newsList.value = res.data.data.list
			newsList.value.forEach(item=>{
                let urls = item.picture.split(',')
                item.imgUrls = urls.map(url=>{
                    if(isHttp(url)){
                        return url
                    }else{
                        return baseUrl.value+url
                    }
                })
			})
		})
	}
	const newsDetailClick = (item) => {
		if (item && item.id){
			newsFormModelRef.value.init(item.id)
		}
	}
	//判断图片链接是否带http
	const isHttp = (str) => {
        return str && str.substr(0,4)=='http';
    }
	//跳转详情
	const detailClick = (table,id) => {
		router.push(`/index/${table}Detail?id=${id}`)
	}
	const moreClick = (table) => {
		router.push(`/index/${table}List`)
	}
	const init = () => {
		//商品信息推荐
		getshangpinxinxiRecomList()
		//商品资讯
		getNewsList()
	}
	init()
</script>

<style lang="scss">
.home_box {
    width: 100%;
    margin: 0 auto;
    padding: 20px 0px 50px;
    display: flex;
    flex-wrap: wrap;
    background:#F4F4F4;  
}
.recomList_view {
     width: 100%;
      margin-left:auto;
    margin-right:auto;
    margin-top: 30px;
    position: relative;
    order:5;
     background:url('http://clfile.zggen.cn/20251022/c96b898cded64151b106285e8c40c52c.png')no-repeat;
    background-size: 100% 100%;
border-radius: 0px 0px 0px 0px;  
    padding:20px 7%;
}

.recomList_view .list {
    width: calc(100% + 20px);
    display: flex;
    flex-wrap: wrap;
    margin-top: 20px;
    margin-left: -10px;
    
}



.recomList_view .item img {
    display:block;
    width: 80%;
   
    object-fit: cover;
    border-radius:20px;
 
    margin: 20px auto;
    
}

.recomList_view .thumbsupnum,.recomList_view  .storeupnum,.recomList_view .clicknum {
    display: flex;
    align-items: center;
    gap: 6px;
}

.recomList_view .categoryList .item {
    background: #f0f0f0;
    padding: 10px 20px;
    text-align: center;
    min-width: 100px;
}

.recomList_view .el-carousel {
    height: 100%;
}

.recomList_view .el-carousel img {
    height: 100%;
}

.recomList_view .el-carousel__container {
    height: 100%;
}



.recomList_view .item .content .title{
    width: 100%;
    color: #000000;
    font-weight: 400;
font-size: 16px;
color: #000000;
}






.recomList_view .thumbsupnum {
   background: none;
border-radius: 0px 0px 0px 0px;
border: 0px solid #64B0E5;
    color:var(--theme);
    text-align:center;
   flex: 1;
height: 30px;

    display: flex;
    align-items: center;
      justify-content:center;
}

.recomList_view .storeupnum {
   background: none;
border-radius: 0px 0px 0px 0px;
border: 0px solid #64B0E5;
    color:#FEBA55;
    text-align:center;
   flex: 1;
height: 30px;

    display: flex;
    align-items: center;
      justify-content:center;
}

.recomList_view .clicknum {
   background: none;
border-radius: 0px 0px 0px 0px;
border: 0px solid #64B0E5;
    color:#96430E;
    text-align:center;
   flex: 1;
height: 30px;

    display: flex;
    align-items: center;
      justify-content:center;
}






/* nf9 */


.recomList_view .center_view .section_title span{
    margin-left:15px;
    position:relative;
}



.recomList_view .list .item{
border-radius: 20px 20px 20px 20px;
   
}

.recomList_view .pricenumdiv {
  
    width:100%;
    display:flex;
    justify-content:center;
}

.recomList_view .content .gd {
    width: 100%;
    height: 45px;
    line-height: 45px;
    text-align: center;
    font-size: 16px;
    color: var(--theme);
 
    background: #E8F0FD;
border-radius: 10px 10px 10px 10px;
    margin: 10px 0 0;
    order:11;
}



.recomList_view .content {
    margin-top:30px;
   z-index:2;
    position:relative;
   
}
.recomList_view .list .item{
 position:relative;
}
/* .recomList_view .list .item::before{
    width:100%;
    height:300px;
    content:'';
    background:url(http://clfile.zggen.cn/20250920/696f145466aa47fe9e631a1ba27e42e8.png)no-repeat ;
    background-size:100% 100% !important;
    position:absolute;
    background-size:contain;
    top:70%;
    z-index:1;
} */

/* nf13 */





.recomList_view .item{
border-radius: 0px 0px 0px 0px!important;
    box-shadow:none!important;
}









/* nf14 */



.recomList_view .num-row {
    display: flex;
    flex-wrap: wrap;
    margin-top: 10px;
    width:100%;
    justify-content:space-around;
    gap:20px;
}
/* nf20 */
.recomList_view .item .content {
    width: 100%;
    padding: 14px;
    display: flex;
    flex-wrap: wrap;
    
}
.recomList_view .list .item {
    width: calc(20% - 20px);
    margin: 0 10px 20px;
    overflow: hidden;
background: #FFFFFF!important;
box-shadow: 0px 0px 10px 0px rgba(69,140,122,0.3)!important;
border-radius: 50px 50px 50px 0px!important;
    padding:10px;
}

.recomList_view .tuijiandiv {
background: #FFFFFF;
border-radius: 50px 50px 50px 0px;
border: 2px solid #458C7A;
    padding:10px;
}

.recomList_view .item .content .price {
     
    text-align: left;
    font-weight: 600;
    line-height: 1.5;
    margin: 5px 0 0 0;
    order: 5;
    font-weight: 900;
font-size: 24px;
color: #FFFFFF;
background: var(--theme);
border-radius: 20px;
    padding:5px 10px;
    margin-top:20px;
    margin-right:auto;
}

.recomList_view .more {
    text-align:center;
    height:50px;
    line-height:50px;

}
.recomList_view .more span{
    background:var(--theme);
    color:#FFFFFF;
    padding:5px 10px;
    border-radius:20px;
}
.recomList_view .tableName  {
    font-size: 26px;
    color: var(--theme);
    text-align: center;
    font-weight: 500;
    background:url('http://clfile.zggen.cn/20251022/e38740fd61084dddb04bbd89341bb04e.png')no-repeat center;
    
}


.newsList_view {
    width: 100%;
    padding:0 7%;
    margin-top: 30px;
    margin-left:auto;
    margin-right:auto;
    position: relative;
    order: 2;
      background:url('http://clfile.zggen.cn/20251022/b734e736ac2d46c282a5496c0b5891f8.png')no-repeat;
    background-size:100% 100%;
}


.newsList_view .list {
    width: 100%;
    margin-top: 30px;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
}


.newsList_view .item .imgbox {
    margin: 0 auto;
    width:30%;
}

.newsList_view .item .infobox {
    flex:1;
}
.newsList_view .item .infobox .title {
    width: 100%;
    font-size: 16px;
    color: #000;
    font-weight: 600;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
}
.newsList_view .item .infobox .intro{
    margin-top:5px;
    font-size: 14px;
    color: #999;
    line-height: 24px;
    padding-right: 10px;
}
.newsList_view .item .infobox .date {
    margin-top:5px;
    margin-bottom: 30px;
    text-align: left;
    color: #000;
}
.newsList_view .item .infobox .date span{
    display: block;
    float: right;
    color: #b54043;
    padding-right: 10px;
}
.newsList_view .el-carousel {
    height: 100%;
}
.newsList_view .el-carousel__container {
    height: 100%;
}

/* nf13 */


.newsList_view .item .imgbox img{
    width: 100%;
    height: 160px;
    object-fit: cover;
    border-radius: 20px;
}






/* nf14 */



.newsList_view .intonewbtn  span{
    display:block;
    width: 120px;
height: 30px;
background: var(--theme);
border-radius: 5px 5px 5px 5px;
    color:#FFFFFF;
    text-align:center;
    line-height:30px;
}

/* nf20 */
.newsList_view .newright {
    display:flex;
    flex-direction:column;
    width:60%;
}

.newsList_view .newcenter {
    display:flex;
    border-radius: 50px 50px 50px 0px;
border: 2px solid #458C7A;
    padding:20px;
}
.newsList_view .item {
   width: calc(33% - 30px);
  
    display: flex;
    flex-wrap: wrap;
    flex-direction:column;
    justify-content:space-around;
   
      margin: 0 0 30px 30px;
    padding:20px;
   background: #FFFFFF;
box-shadow: 0px 0px 10px 0px rgba(0,0,0,0.3);
border-radius: 50px 50px 50px 0px;
}
 

.newsList_view .more {
    width:100%;
    text-align:center;
    margin:30px;
}

.newsList_view .more span{
   font-weight: 400;
font-size: 16px;
color:#FFF;
    background:var(--theme);
    border-radius:10px;
    padding:5px 10px;
}

.newsList_view .tableName {
   font-size: 26px;
    color: var(--theme);
    text-align: center;
    font-weight: 500;
    background:url('http://clfile.zggen.cn/20251022/e38740fd61084dddb04bbd89341bb04e.png')no-repeat center;
}


</style>