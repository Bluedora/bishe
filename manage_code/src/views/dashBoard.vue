<template>
<div class="board_view">
<div class="header">
    <div class="header-left">
        <div class="date">
            <el-icon size="20px"><Timer /></el-icon>
            {{moment(now).format("YYYY年MM月DD日")}}
            <span>{{moment(now).format("HH:mm:ss")}}</span>
        </div>
    </div>
    <div class="projectName animate__animated animate__slideInDown">{{projectName}}</div>
    <div class="header-right">
        <div class="back" @click="backClick">管理界面</div>
        <iframe scrolling="no" src="https://widget.tianqiapi.com/?style=tz&skin=pitaya&city=深圳&color=ffffff" frameborder="0" width="100%" height="30" allowtransparency="true"></iframe>
    </div>
</div>
<div class="content">
    <div class="left1">
        <div class="count-list">
            <div class="count-item">
                <div class="count-title"><span>商品信息总数</span></div>
                <div class="count-number"><countTo :startVal="0" :endVal="shangpinxinxiCount" :duration="1000"></countTo></div>
            </div>
            <div class="count-item">
                <div class="count-title"><span>商品订单总数</span></div>
                <div class="count-number"><countTo :startVal="0" :endVal="ordersCount" :duration="1000"></countTo></div>
            </div>
            <div class="count-item">
                <div class="count-title"><span>用户总数</span></div>
                <div class="count-number"><countTo :startVal="0" :endVal="yonghuCount" :duration="1000"></countTo></div>
            </div>
        </div>

        <div class="left1-bottom">
    <div class="block block1">
        <div class="block-title"><span>用户性别统计</span></div>
        <div class="chart" id="chart1"></div>
    </div>

    <div class="block block2">
        <div class="block-title"><span>商品类型统计</span></div>
        <div class="chart" id="chart2"></div>
    </div>



    <div class="block block3">
        <div class="block-title"><span>商品价格统计</span></div>
        <div class="chart" id="chart3"></div>
    </div>

    <div class="block block4">
        <div class="block-title"><span>收藏数统计</span></div>
        <div class="chart" id="chart4"></div>
    </div>

        </div>
    </div>
    <div class="right1">
        <div class="right1-top">
    <div class="block block5">
        <div class="block-title"><span>商品销售总价统计</span></div>
        <div class="chart" id="chart5"></div>
    </div>

        </div>

    </div>
</div>

</div>
</template>
<script setup>
    import {
        inject,
        nextTick,
        ref,
        getCurrentInstance,
        onMounted,
        onUnmounted,
        computed
    } from 'vue';
    import {
        useStore
    } from 'vuex';
    const store = useStore()
    const user = computed(()=>store.getters['user/session'])
    const moment = window.moment
    const context = getCurrentInstance()?.appContext.config.globalProperties;
    const projectName = context.$project.projectName
    const baseUrl = context.$config.url

    //时间
    const now = ref(new Date())
    const initDate = ()=>{
        const timer = setInterval(() => {
            now.value = new Date()
        }, 1000)
        onUnmounted(() => {
            clearInterval(timer)
        })
    }
    initDate()

    const backClick = ()=>{
        context?.$router.push('/')
    }
import countTo from '@/components/count-to/vue-countTo.vue';
	const shangpinxinxiCount = ref(0)
    //数量统计
	const getshangpinxinxiCount = () => {
		context.$http({
			url:'shangpinxinxi/count',
			method: 'get'
		}).then(res=>{
			shangpinxinxiCount.value = res.data.data
		})
	}
	const ordersCount = ref(0)
    //数量统计
	const getordersCount = () => {
		context.$http({
			url:'orders/count',
			method: 'get'
		}).then(res=>{
			ordersCount.value = res.data.data
		})
	}
	const yonghuCount = ref(0)
    //数量统计
	const getyonghuCount = () => {
		context.$http({
			url:'yonghu/count',
			method: 'get'
		}).then(res=>{
			yonghuCount.value = res.data.data
		})
	}
    //判断是否有统计图筛选权限
    const changeStatQuery = (arr)=>{
        if(!arr){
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
    import '@/assets/js/echarts-theme1'
    //获取数据并渲染图表
    const getChart2 = () =>{
        nextTick(async ()=>{
            var shangpinleixingEchart1 = echarts.init(document.getElementById("chart2"),'theme1');
			let params = {}
            context.$http({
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
                        name: res[i].shangpinleixing                    })
                }
                var option = {};
                option = {
    title: {
        show: false,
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
    xAxis: {
        data: xAxis.slice(0,12), 
        type: 'category',
        axisLabel: {
        "interval": 0,
        "rotate": 25,
          // 核心：自定义格式化函数
          formatter: function (value) {
            const label = String(value);
            return label.length > 5 ? label.slice(0, 5) + '...' : label;
          },
        }
    },
    yAxis: {
        type: 'value',
        "minInterval": 1
    },
    grid:{
    left: "20",
    top: "10",
    right: "20",
    bottom: "10",
    containLabel: true
    },
    series:{
        bottom: '5',
        data: yAxis.slice(0,12), 
        type: 'bar',
        colorBy:'data',
        barWidth: 20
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
    //获取数据并渲染图表
    const getChart3 = () =>{
        nextTick(async ()=>{
            var priceEchart2 = echarts.init(document.getElementById("chart3"),'theme1');
			let params = {}
            context.$http({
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
                        name: res[i].shangpinmingcheng                    })
                }
                var option = {};
                option = {
    title: {
        show: false,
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
    xAxis: {
        data: xAxis.slice(0,12), 
        type: 'category',
        axisLabel: {
        "interval": 0,
        "rotate": 25,
          // 核心：自定义格式化函数
          formatter: function (value) {
            const label = String(value);
            return label.length > 5 ? label.slice(0, 5) + '...' : label;
          },
        }
    },
    yAxis: {
        type: 'value',
        "minInterval": 1
    },
    grid:{
    left: "20",
    top: "10",
    right: "20",
    bottom: "10",
    containLabel: true
    },
    series:{
        bottom: '5',
        data: yAxis.slice(0,12), 
        type: 'bar',
        colorBy:'data',
        barWidth: 20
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
    //获取数据并渲染图表
    const getChart4 = () =>{
        nextTick(async ()=>{
            var storeupNumberEchart3 = echarts.init(document.getElementById("chart4"),'theme1');
			let params = {}
            context.$http({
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
                        name: res[i].shangpinmingcheng                    })
                }
                var option = {};
                option = {
    title: {
        show: false,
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
    xAxis: {
        data: xAxis.slice(0,12), 
        type: 'category',
        axisLabel: {
        "interval": 0,
        "rotate": 25,
          // 核心：自定义格式化函数
          formatter: function (value) {
            const label = String(value);
            return label.length > 5 ? label.slice(0, 5) + '...' : label;
          },
        }
    },
    yAxis: {
        type: 'value',
        "minInterval": 1
    },
    grid:{
    left: "20",
    top: "10",
    right: "20",
    bottom: "10",
    containLabel: true
    },
    series:{
        bottom: '5',
        data: yAxis.slice(0,12), 
        type: 'bar',
        colorBy:'data',
        barWidth: 20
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
    //获取数据并渲染图表
    const getChart5 = () =>{
        nextTick(async ()=>{
            var totalEchart1 = echarts.init(document.getElementById("chart5"),'theme1');
			let params = {}
            context.$http({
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
                        name: res[i].goodname                    })
                }
                var option = {};
                option = {
    title: {
        show: false,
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
    xAxis: {
        data: xAxis.slice(0,12), 
        type: 'category',
        axisLabel: {
        "interval": 0,
        "rotate": 25,
          // 核心：自定义格式化函数
          formatter: function (value) {
            const label = String(value);
            return label.length > 5 ? label.slice(0, 5) + '...' : label;
          },
        }
    },
    yAxis: {
        type: 'value',
        "minInterval": 1
    },
    grid:{
    left: "20",
    top: "10",
    right: "20",
    bottom: "10",
    containLabel: true
    },
    series:{
        bottom: '5',
        data: yAxis.slice(0,12), 
        type: 'bar',
        colorBy:'data',
        barWidth: 20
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
    //获取数据并渲染图表
    const getChart1 = () =>{
        nextTick(async ()=>{
            var xingbieEchart1 = echarts.init(document.getElementById("chart1"),'theme1');
			let params = {}
            context.$http({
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
                        name: res[i].xingbie                    })
                }
                var option = {};
                option = {
    title:{
        show: false,
        text: '用户性别统计',
        left: 'center'
    },
    legend: {
        orient: 'vertical',
        left: 'left',
        itemWidth: 4,
        itemHeight: 4
    },
    tooltip: {
        trigger: 'item',
        formatter: '{b} : {c} ({d}%)'
    },
    series: [
        {
            left: '20%',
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


    //初始化
    const init=()=>{
        getshangpinxinxiCount()
        getordersCount()
        getyonghuCount()
        getChart2()
        getChart3()
        getChart4()
        getChart5()
        getChart1()
    }
    init()
    onMounted(()=>{
        //通过资源是否可访问，判断天气服务是否可用
        const iframes = document.getElementsByTagName('iframe');
        for(let i=0;i<iframes.length;i++){
            const iframe = iframes[i]
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';
            link.href = 'https://widget.tianqiapi.com/static/skin/pitaya/qing.png';
            link.onload = () => {
                //PNG 加载成功
                document.head.removeChild(link);
            };

            link.onerror = () => {
                //PNG 加载失败
                iframe.style.display='none'
                document.head.removeChild(link);
            };
            document.head.appendChild(link);
        }
    })
</script>
<style lang="scss">
.chart{
    width: 100%;
    height: 100%;
}
.condition-box {
    display: flex;
    gap: 10px;
    justify-content: center;
}

.condition-box>* {
    max-width: 300px;
}
.board_view {
    display: flex;
    flex-wrap: wrap;
    align-content: flex-start;
    width: 100%;
    height: 100vh;
    background-color: #05060F;
    background-size: 100% 100%;
    background-repeat: no-repeat;
    overflow: hidden;
    padding: 20px;
    background-size: 100% 100%;
}

.board_view .header {
    width: 100%;
    position: relative;
    margin: 0px;
    height: 60px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0;
    border-radius: 0;
    background-image: url(http://clfile.zggen.cn/20251210/cd49937fcda74f91910056c25107bce9.webp);
    background-size: 100% 100%;
}

.board_view .projectName {
    margin: 0px;
    width: 60%;
    line-height: 70px;
    height: 70px;
    color: #AFA0FB;
    font-size: 26px;
    font-weight: 700;
    background-size: 100% 100%;
    text-align: center;
}

.board_view .date {
    display: inline-block;
    font-size: 14px;
    background-size: 100% 100%;
    padding-left: 20px;
    letter-spacing: 2px;
    display: flex;
    align-items: center;
    gap: 4px;
    margin-right: 20px;
}
.board_view .back {
    display: inline-block;
    font-size: 16px;
    cursor: pointer;
    order: -1;
    margin-right: 20px;
    padding: 4px 10px;
    border: 2px solid #0D331B;
    border-radius: 20px;
}

.board_view .content {
    height: calc(100vh - 100px);
    padding: 20px 0 0;
    width: 100%;
    justify-content: space-between;
    gap: 20px;
    align-items: center;
    display: flex;
}
.board_view .count-list {
    display: flex;
    /* width: 100%; */
    /* flex-wrap: wrap; */
    justify-content: center;
    gap:10px;
    background-size: 100% 100%;
    gap: 12px;
}

.board_view .count-item {
    display: flex;
    justify-content: center;
    padding: 12px;
    flex-direction: column;
    color: #fff;
    height: 94px;
    width: 300px;
    background-image: url(http://clfile.zggen.cn/20251210/9ac750c5834d4ceaa1d30f8ac80ce649.webp);
    background-size: 100% 100%;
    background-repeat: no-repeat;
    position: relative;
    font-size: 16px;
    max-width: calc(50% - 10px);
}
.board_view .systemInfo {
    display: flex;
    height: auto;
    background-size: 100% 100%;
    flex: 1;
    flex-direction: column;
}

.board_view .el-carousel {
    margin: 0px auto;
    width: 100%;
    height: 50%;
    border: none;
    border-radius: 20px;
}

.board_view .systemInfo_content {
    line-height: 28px;
    font-size: 14px;
    height: 100%;
    flex: 1;
    overflow: auto;
    padding: 10px;
}

.board_view .systemInfo_img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}
.board_view .block-title,.board_view .map-title {
    width: 100%;
    text-align: left;
    height: 40px;
    line-height: 40px;
    margin: 0px;
    font-size: 16px;
    color: #fff;
    flex-shrink: 0;
    background-image: url(http://clfile.zggen.cn/20251210/0fcff2f9aaae49e39a721e1f67dfb73e.webp);
    padding-left: 50px;
    position: relative;
    background-size: 34px 34px;
    background-repeat: no-repeat;
    background-position: 6px 4px;
    background-color: rgba(255,255,255,0.05);
    box-shadow: 0px 0px 2px 0px rgba(255,255,255,0.3);
    border-radius: 10px 10px 10px 10px;
}
.board_view .el-table img {
    width: 100px;
    height: 50px;
    object-fit: fill;
}

.board_view .el-table {
    --el-table-bg-color: rgba(0,0,0,0);
    --el-table-tr-bg-color: rgba(0,0,0,0);
    --el-table-header-bg-color: rgba(0,0,0,0);
    --el-table-header-text-color: #fff;
    --el-table-text-color: #fff;
    --el-table-row-hover-bg-color: rgba(255,255,255,0.2);
}
.board_view .chart,.board_view #map {
    flex: 1;
    height: calc(100% - 40px);
}

.board_view .el-table {
    height: calc(100% - 40px);
}

.board_view .block {
    width: 100%;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    flex: 1;
}

.board_view iframe {
    width: 230px;
    height: 20px;
}

.board_view .count-number {
    font-size: 26px;
    font-weight: 700;
}

.board_view .count-title {
}

.board_view .el-carousel__container {
    height: 100%!important;
}

.board_view .systemInfo_content::-webkit-scrollbar {
    background:none;
    color:#fff;
    width:10px;
    background:rgba(255,255,255,0.1);
}
.board_view .systemInfo_content::-webkit-scrollbar-thumb{
    background-color:rgba(255,255,255,0.2);
    border-radius:10px;
    width:10px;
}

.board_view .forecast-box {
    display: flex;
    flex-direction: column;
    gap: 10px;
    flex-wrap: wrap;
    justify-content: center;
    align-content: flex-start;
    align-items: center;
    flex: 1;
}

.board_view .forecast-btn {
    text-align: center;
    line-height: 38px;
    border-radius: 20px 20px 20px 20px;
    width: 80%;
    height: 40px;
    background: transparent;
    border: 2px solid #AC9DFB;
}

.board_view .header-left {
    width: 20vw;
    /* padding-left: 20px; */
    display: flex;
    align-items: center;
}

.board_view .header-right, .board_view .header-left {
    display: flex;
    align-items: center;
    white-space: nowrap;
    height: 100%;
    background-size: 100% 100%;
    color: #fff;
    padding: 0 20px;
    min-width: 20%;
}

.board_view .block,.board_view .systemInfo,.board_view .forecast-box {
    color: #fff;
    background: rgba(255,255,255,0.05);
    position: relative;
    border-radius: 10px;
    padding: 10px;
    width: 100%;
}
.board_view #map {
    flex: 1;
    /* background-image: url(); */
    background-size: contain;
    background-position: center;
    background-repeat: no-repeat;
    border: none!important;
}

.board_view .el-input__wrapper {
    height: 30px;
    border-color: rgba(0,0,0,0);
    border-radius: 10px 10px 10px 10px;
    box-shadow: none;
    background: transparent;
    border: 2px solid #AC9DFB;
    margin-top: 4px;
}
.board_view .el-table {
    flex: 1!important;
}
.board_view .list {
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    color: #fff;
    overflow: auto;
    padding-top: 10px;
}

.board_view .list-item {
    width: calc(32% - 10px);
}

.board_view .list-item img {
    width: 100%;
    height: 90px;
    object-fit: cover;
    border-radius: 6px;
}

.board_view ::-webkit-scrollbar {
    background:none;
    color:#fff;
    width:10px;
    background:rgba(255,255,255,0.1);
}
.board_view ::-webkit-scrollbar-thumb{
    background-color:rgba(255,255,255,0.2);
    border-radius:10px;
    width:10px;
}

.board_view .forecast-result {
    text-align: center;
    /* flex: 1; */
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
}

.board_view .forecast-item {
    width: 100%;
    display: flex;
    align-items: center;
}

.board_view .date>span {
    margin-left: 12px;
}

.board_view .map-title {
    background: none!important;
    border: none!important;
    box-shadow: none!important;
}


.board_view .forecast-item .label {
    white-space: nowrap;
    width: 100px;
}

.board_view .map {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    flex: 1;
}

.left1 {
    width: 65%;
    display: flex;
    flex-direction: column;
    height: 100%;
    gap: 20px;
}

.right1 {
    width: 35%;
    height: 100%;
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.left1-bottom {
    flex: 1;
    height: 0;
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    /* flex-direction: column; */
    width: 100%;
}

.right1-top,.right1-bottom {
    flex: 1;
    display: flex;
    gap: 10px;
    flex-direction: column;
    height: 0;
}

.left1-bottom>* {
    min-width: calc(33% - 10px);
    max-height: calc(50% - 10px);
}

.board_view img.el-image__inner {
    object-fit: contain!important;
}

</style>
