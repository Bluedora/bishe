<template>
	<div>
		<div class="center_view">
			<div class="list_search_view">
				<el-form :model="searchQuery" class="search_form" >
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
						<el-button class="search_btn" type="primary" @click="searchClick()" size="small">搜索</el-button>
					</div>
				</el-form>
				<div class="btn_view">
					<el-button class="add_btn" type="success" @click="addClick" v-if="btnAuth('shangpinxinxi','新增')">
						新增
					</el-button>
                    <el-button class="statis_btn" type="warning" @click="echartClick1" v-if="btnAuth('shangpinxinxi','商品类型统计')">
                        商品类型统计
                    </el-button>
                    <el-button class="statis_btn" type="warning" @click="echartClick2" v-if="btnAuth('shangpinxinxi','商品价格统计')">
                        商品价格统计
                    </el-button>
                    <el-button class="statis_btn" type="warning" @click="echartClick3" v-if="btnAuth('shangpinxinxi','收藏数统计')">
                        收藏数统计
                    </el-button>
				</div>
			</div>
			<div class="dataList"
				 v-if="btnAuth('shangpinxinxi','查看')"
			>
				<div class="item" v-for="(item,index) in list" :key="item.id">
                    <template v-if="item.shangpintupian">
                        <el-image v-if="item.shangpintupian.substring(0,4)=='http'" preview-teleported
                                  :preview-src-list="[item.shangpintupian.split(',')[0]]"
                                  :src="item.shangpintupian.split(',')[0]"></el-image>
                        <el-image v-else preview-teleported
                                  :preview-src-list="[$config.url+item.shangpintupian.split(',')[0]]"
                                  :src="$config.url+item.shangpintupian.split(',')[0]">
                        </el-image>
                    </template>
					<div class="title">商品名称：{{item.shangpinmingcheng}}</div>
					<div class="title">{{item.shangpinleixing}}</div>
					<div class="title">{{item.shangpinjianjie}}</div>
                    <div class="title status-row">
                    </div>
					<div class="btns">
						<el-button class="view_btn" type="info" v-if=" btnAuth('shangpinxinxi','查看')" @click="infoClick(item.id)">
							详情
						</el-button>
						<el-button class="edit_btn" type="primary" @click="editClick(item.id,item)" v-if=" btnAuth('shangpinxinxi','修改')">
							修改
						</el-button>
						<el-button class="del_btn" type="danger" @click="delClick(item.id,item)"  v-if="btnAuth('shangpinxinxi','删除')">
							删除
						</el-button>
						<el-button class="operate_btn" v-if="btnAuth('shangpinxinxi','查看评论')" type="warning" @click="commentClick(item.id)">
							查看评论
						</el-button>
                        <el-button class="operate_btn" v-if="btnAuth('shangpinxinxi','私信')" type="success" @click="chatClick(item)">
                          私信
                        </el-button>
					</div>
				</div>
			</div>
			<el-pagination
				background
				:layout="layouts.join(',')"
				:total="total"
				:page-size="listQuery.limit"
                v-model:current-page="listQuery.page"
				prev-text="<"
				next-text=">"
				:hide-on-single-page="true"
				:page-sizes="[10, 20, 30, 40, 50, 100]"
				@size-change="sizeChange"
				@current-change="currentChange"  />
		</div>
		<formModel ref="formRef" @formModelChange="formModelChange"></formModel>
		<!-- 统计图弹窗 -->
		<el-dialog v-model="echartVisible" modal-class="edit_form_modal" class="edit_form" title="统计图" width="70%">
			<el-tabs v-model="echartActive" class="demo-tabs" @tab-change="echartTabClick" type="card">
                <el-tab-pane label="商品类型统计" name="1" v-if="btnAuth('shangpinxinxi','商品类型统计')"></el-tab-pane>
                <el-tab-pane label="商品价格统计" name="2" v-if="btnAuth('shangpinxinxi','商品价格统计')"></el-tab-pane>
                <el-tab-pane label="收藏数统计" name="3" v-if="btnAuth('shangpinxinxi','收藏数统计')"></el-tab-pane>
			</el-tabs>
			<div v-if="echartActive==1">
				<div id="shangpinleixingEchart1" style="width:100%;height:600px;"></div>
			</div>
			<div v-if="echartActive==2">
				<div id="priceEchart2" style="width:100%;height:600px;"></div>
			</div>
			<div v-if="echartActive==3">
				<div id="storeupNumberEchart3" style="width:100%;height:600px;"></div>
			</div>
			<template #footer>
				<span class="formModel_btn_box">
					<el-button class="cancel_btn" @click="echartVisible=false">取消</el-button>
				</span>
			</template>
		</el-dialog>
        <el-dialog v-model="chatVisible" :title="nowfname" width="70%" destroy-on-close @close="chatClose" :append-to-body="true"
				   class="chat-dialog">
			<div class="chat_view">
                <div class="chat-content">
                    <div class="chat-item" :key="item.id" v-for="(item,index) in chatList">
                        <div class="chat_time" v-if="index>1&&moment(chatList[index-1].addtime).date()!=moment(item.addtime).date()||index==0">
                            {{ item.addtime }}
                        </div>
                        <div v-if="item.uid==user.id" class="right-content">
							<div class="user">
								<span>{{store.state.user.username}}</span>
								<img :src="store.getters['user/avatar']" style="width: 50px;height: 50px;">
							</div>
							<div class="content">
								<el-alert v-if="item.format==1" class="text-content" :title="item.content" :closable="false"
										  type="success"></el-alert>
								<el-image v-else-if="item.format==2" :src="baseUrl + item.content"
										  class="chat_img" fit="scale-down"
										  :preview-src-list="[baseUrl + item.content]"></el-image>
								<video v-else-if="item.format==3" controls style="width: 200px;height: 160px">
									<source :src="baseUrl + item.content">
								</video>
								<audio v-else-if="item.format==5" controls style="height: 40px;">
									<source :src="baseUrl + item.content">
								</audio>
								<div v-else @click="downloadFile(item.content)" class="chat-file"
									 style="display: flex;align-items: center;gap: 10px;border: 1px solid #999;padding: 10px;cursor: pointer;">
									<el-icon style="font-size: 30px;"><Document /></el-icon><span>点击下载</span>
								</div>
							</div>
                        </div>
                        <div v-else class="left-content">
							<div class="user">
								<span>{{nowfname}}</span>
								<img :src="baseUrl+nowfpic" style="width: 50px;height: 50px;">
							</div>
							<div class="content">
								<el-alert v-if="item.format==1" class="text-content" :title="item.content" :closable="false"
										  type="warning"></el-alert>
								<el-image v-else-if="item.format==2" :src="baseUrl + item.content"
										  class="chat_img" fit="scale-down"
										  :preview-src-list="[baseUrl + item.content]"></el-image>
								<video v-else-if="item.format==3" controls style="width: 200px;height: 160px">
									<source :src="baseUrl + item.content">
								</video>
								<audio v-else-if="item.format==5" controls style="height: 40px;">
									<source :src="baseUrl + item.content">
								</audio>
								<div v-else @click="downloadFile(item.content)" class="chat-file"
									 style="display: flex;align-items: center;gap: 10px;border: 1px solid #999;padding: 10px;cursor: pointer;">
									<el-icon style="font-size: 30px;"><Document /></el-icon><span>点击下载</span>
								</div>
							</div>
                        </div>
                        <div class="clear-float"></div>
                    </div>
                </div>
                <div class="input_box">
                    <div class="actionBar">
                        <el-popover
                            title="表情"
                            width="auto"
                            trigger="click"
                            placement="top"
                        >
                            <template #reference>
                                <i class="iconfont icon-xiaolian expression-icon-btn" style="font-size: 24px;"></i>
                            </template>
                            <template #default>
                                <Picker
                                    :data="emojiIndex"
                                    :emojiSize="24"
                                    :showPreview="showEmoji"
                                    :infiniteScroll="false"
                                    set="apple"
                                    @select="handleEmoji"
                                    :showSearch="false"
                                    :i18n="emojiI18n"
                                />
                            </template>
                        </el-popover>
                        <el-upload class="upload" :action="uploadUrl" :on-success="uploadSuccess"
                                   :show-file-list="false" accept="image/*,.mp4,.mp3">
                            <el-icon style="font-size: 28px">
                                <FolderAdd/>
                            </el-icon>
                        </el-upload>
                    </div>
                    <div class="input-row">
                        <el-input class="textarea" type="textarea" v-model="chatForm.content"></el-input>
                    </div>
                    <div class="send-box">
                        <el-button class="send" type="primary" @click="addChat">发送</el-button>
                    </div>
                </div>
            </div>
        </el-dialog>
	</div>
</template>
<script setup>
	import axios from 'axios'
	const moment = window.moment
	import {
		reactive,
		ref,
		getCurrentInstance,
		nextTick,
		onMounted,
		watch,
		computed,
		inject
	} from 'vue'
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
	import formModel from './formModel.vue'
	//基础信息
	const tableName = 'shangpinxinxi'
	const formName = '商品信息'
	const route = useRoute()
    const router = useRouter()
	const role = context.$toolUtil.storageGet('sessionTable')
	//基础信息
	onMounted(()=>{
	})
	//列表数据
	const list = ref(null)
	const table = ref(null)
	const listQuery = ref({
		page: 1,
		limit: 20,
		sort: 'id',
		order: 'desc'
	})
	const searchQuery = ref({})
	const selRows = ref([])
	const listLoading = ref(false)
	const listChange = (row) =>{
		nextTick(()=>{
			//table.value.clearSelection()
			table.value.toggleRowSelection(row)
		})
	}
	//列表
	const getList = () => {
		listLoading.value = true
		let params = JSON.parse(JSON.stringify(listQuery.value))
		params['sort'] = 'id'
		params['order'] = 'desc'
		if(searchQuery.value.shangpinmingcheng&&searchQuery.value.shangpinmingcheng!=''){
			params['shangpinmingcheng'] = '%' + searchQuery.value.shangpinmingcheng + '%'
		}
		context.$http({
			url: `${tableName}/page`,
			method: 'get',
			params: params
		}).then(res => {
			listLoading.value = false
			list.value = res.data.data.list
			total.value = Number(res.data.data.total)
		})
	}
	//删
	const delClick = (id,row={}) => {
		let ids = []
		if (id) {
			ids = [id]
		} else {
			if (selRows.value.length) {
				for (let x in selRows.value) {
					ids.push(selRows.value[x].id)
				}
			} else {
				return false
			}
		}
		ElMessageBox.confirm(`是否删除选中${formName}`, '提示', {
			confirmButtonText: '是',
			cancelButtonText: '否',
			type: 'warning',
		}).then(() => {
			context.$http({
				url: `${tableName}/delete`,
				method: 'post',
				data: ids
			}).then(res => {
				context?.$toolUtil.message('删除成功', 'success',()=>{
					getList()
				})
			})
		}).catch(_ => {})
	}
	//多选
	const handleSelectionChange = (e) => {
		selRows.value = e
	}
	//列表数据
	//分页
	const total = ref(0)
	const layouts = ref(["total","prev","pager","next","jumper"])
	const sizeChange = (size) => {
		listQuery.value.limit = size
		getList()
	}
	const currentChange = (page) => {
		listQuery.value.page = page
		getList()
	}
	//分页
	//权限验证
	const btnAuth = (e,a)=>{
		return context?.$toolUtil.isAuth(e,a)
	}
	//搜索
	const searchClick = () => {
		listQuery.value.page = 1
		getList()
	}
	//表单
	const formRef = ref(null)
	const formModelChange=()=>{
		searchClick()
	}
	const addClick = ()=>{
		formRef.value.init()
	}
	const editClick = (id=null,row={})=>{
		if(id){
			formRef.value.init(id,'edit')
			return
		}
		if(selRows.value.length){
			formRef.value.init(selRows.value[0].id,'edit')
		}
	}

	const infoClick = (id=null)=>{
		if(id){
			formRef.value.init(id,'info')
		}
		else if(selRows.value.length){
			formRef.value.init(selRows.value[0].id,'info')
		}
	}
	// 表单
	// 预览文件
	const preClick = (file) =>{
		if(!file){
			context?.$toolUtil.message('文件不存在','error')
		}
		window.open(context?.$config.url + file)
	}
	// 下载文件
	const download = (file) => {
		if(!file){
			context?.$toolUtil.message('文件不存在','error')
		}
		let arr = file.replace(new RegExp('file/', "g"), "")
		axios.get((location.href.split(context?.$config.name).length>1 ? location.href.split(context?.$config.name)[0] :'') + context?.$config.name + '/file/download?fileName=' + arr, {
			headers: {
				token: context?.$toolUtil.storageGet('Token')
			},
			responseType: "blob"
		}).then(({
			data
		}) => {
			const binaryData = [];
			binaryData.push(data);
			const objectUrl = window.URL.createObjectURL(new Blob(binaryData, {
				type: 'application/pdf;chartset=UTF-8'
			}))
			const a = document.createElement('a')
			a.href = objectUrl
			a.download = arr
			// a.click()
			// 下面这个写法兼容火狐
			a.dispatchEvent(new MouseEvent('click', {
				bubbles: true,
				cancelable: true,
				view: window
			}))
			window.URL.revokeObjectURL(data)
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
				// 使用刚指定的配置项和数据显示图表。
				storeupNumberEchart3.setOption(option);
				  //根据窗口的大小变动图表
				window.onresize = function() {
				    storeupNumberEchart3.resize();
				};
			})
		})
	}
	const isShelvesChange = (row)=>{
		context.$http.post('shangpinxinxi/update',row).then(res=>{
			if(res.data.code==0){
				context.$message.success("操作成功")
			}
		})
	}
    // 查看评论
	const commentClick=(id)=>{
		context?.$router.push('/discussshangpinxinxi?refid=' + id)
	}
	import emojiData from 'emoji-mart-vue-fast/data/all.json'
	import 'emoji-mart-vue-fast/css/emoji-mart.css'
	import {Picker, EmojiIndex} from 'emoji-mart-vue-fast/src'
	const emojiIndex = new EmojiIndex(emojiData)
	const emojiI18n = {
		categories: {
			search: '搜索结果',
			recent: '经常使用',
			smileys: '表情与情感',
			people: '人物与身体',
			nature: '动物与自然',
			foods: '食物与饮料',
			activity: '活动',
			places: '旅行与地理',
			objects: '物品',
			symbols: '符号标志',
			flags: '旗帜',
			custom: 'Custom',
			joy: '哭笑'
		}
	}
	const showEmoji = ref(false)
	// 选中emoji
	const handleEmoji = (e) => {
		chatForm.value.content += e.native;
		showEmoji.value = false
	}
    const chatVisible = ref(false)
    const nowfid = ref(0)
    const nowfpic = ref('')
    const nowfname = ref('')
    const chatList = ref([])
    const chatForm = ref({
        content: ''
    })
    const chatTimer = ref(null)
    const uploadUrl = context?.$config.url + 'file/upload'
    const chatClick = (row) => {
        if (row.shangjiazhanghao == user.value.shangjiazhanghao) {
            context.$toolUtil.message('不能给自己发消息！','error')
            return false
        }
        context.$http.get('shangjia/query', {
			params: {
                shangjiazhanghao: row.shangjiazhanghao
			}
		}).then(res => {
			if (res.data && res.data.code == 0) {
                nowfid.value = res.data.data.id
                nowfname.value = res.data.data.shangjiazhanghao
				if (res.data.data.touxiang) {
                    nowfpic.value = res.data.data.touxiang.split(',')[0]
				} else if (res.data.data.headportrait) {
                    nowfpic.value = res.data.data.headportrait.split(',')[0]
				}
				getChatList()
                scrollFlag.value = true
				chatVisible.value = true
			}
		})
    }
    const scrollFlag = ref(true)
    const getChatList = () => {
        context.$http.get('chatmessage/mlist', {
            params: {
                page: 1,
                limit: 1000,
                uid: user.value.id,
                fid: nowfid.value
            }
        }).then(res => {
            if (res.data && res.data.code == 0) {
                chatList.value = res.data.data.list
                let div = document.getElementsByClassName('chat-content')[0]
                setTimeout(() => {
                    if (div){
                        if(div.scrollTop+div.clientHeight==div.scrollHeight || scrollFlag.value){
                            div.scrollTop = div.scrollHeight
                            scrollFlag.value = false
                        }
                    }
                }, 0)
                chatTimer.value = setTimeout(() => {
                    getChatList()
                }, 5000)
            }
        })
    }
    const chatClose = () => {
        clearTimeout(chatTimer.value)
        chatList.value = []
        getList()
    }
	const downloadFile = (url)=>{
		if(!url){
			return false
		}
		window.open(baseUrl.value + 'file/download?fileName=' + url.replace("file/",''))
	}
    const uploadSuccess = (res) => {
        if (res.code == 0) {
            clearTimeout(chatTimer.value)
            context.$http.get('chatfriend/page', {
                params: {
                    uid: user.value.id,
                    fid: nowfid.value,
                }
            }).then(obj => {
                if (obj.data && obj.data.code == 0) {
                    if (!obj.data.data.list.length) {
                        context.$http.post('chatfriend/add', {
                            uid: user.value.id,
                            fid: nowfid.value,
                            name: nowfname.value,
                            picture: nowfpic.value,
                            type: 2,
                            tablename: 'shangpinxinxi',
                        }).then(res => {
                            context.$http.post('chatfriend/add', {
                                uid: nowfid.value,
                                fid: user.value.id,
                                type: 2,
                                tablename: 'shangpinxinxi',
                                name: context.$toolUtil.storageGet('adminName'),
                                picture: store.state.user.avatar,
                            }).then(res1 => {

                            })
                        })
                    }
					let format;
					if(/(\.png|\.jpg|\.webp)$/i.test(res.file)){    //图片
						format = 2
					}else if(/(\.mp4)$/i.test(res.file)){   //mp4视频
						format = 3
					}else if(/(\.mp3)$/i.test(res.file)){   //mp3音频
						format = 5
					}else{  //文件
						format = 4
					}
                    context.$http.post('chatmessage/add', {
                        uid: user.value.id,
                        fid: nowfid.value,
                        content: 'file/' + res.file,
                        format: format
                    }).then(res2 => {
                        chatForm.value = {
                            content: ''
                        }
                        scrollFlag.value = true
                        getChatList()
                    })
                }
            })
        }
    }
    const addChat = () => {
        if(!chatForm.value.content.trim())return context.$message.error("消息内容不能为空")
        clearTimeout(chatTimer.value)
        context.$http.get('chatfriend/page', {
            params: {
                uid: user.value.id,
                fid: nowfid.value,
            }
        }).then(obj => {
            if (obj.data && obj.data.code == 0) {
                if (!obj.data.data.list.length) {
                    context.$http.post('chatfriend/add', {
                        uid: user.value.id,
                        fid: nowfid.value,
                        name: nowfname.value,
                        picture: nowfpic.value,
                        type: 2,
                        tablename:  'shangjia' ,
                    }).then(res => {
                        context.$http.post('chatfriend/add', {
                            uid: nowfid.value,
                            fid: user.value.id,
                            type: 2,
                            tablename: localStorage.getItem('sessionTable'),
                            name: context.$toolUtil.storageGet('adminName'),
                            picture: store.state.user.avatar,
                        }).then(res1 => {

                        })
                    })
                }
                context.$http.post('chatmessage/add', {
                    uid: user.value.id,
                    fid: nowfid.value,
                    content: chatForm.value.content,
                    format: 1
                }).then(res2 => {
                    chatForm.value = {
                        content: ''
                    }
                    scrollFlag.value = true
                    getChatList()
                })
            }
        })
    }
	//初始化
	const init = () => {
		getList()
	}
	init()
</script>
<style lang="scss" scoped>
	// 表格样式
	.el-table {
		:deep(.el-table__body-wrapper) {
			tbody {
			}
		}
	}
	.section-content {
		cursor: pointer;
		padding: 20px;
		box-shadow: 0px 4px 10px 0px rgba(0, 0, 0, 0.3);
		margin: 0 0 20px;
		color: #333;
		background: #fff;
		display: flex;
		width: 100%;
		border-color: #efefef;
		border-width: 0;
		align-items: center;
		border-style: solid;
		position: relative;
	}

	.section-content:hover {
		color: #fff;
		background: #DF847F10;
	}
	.chat-content {
		padding-bottom: 20px;
		width: 100%;
		margin-bottom: 10px;
		max-height: 300px;
		height: 300px;
		overflow-y: scroll;
		border: 1px solid #eeeeee;
		background: #fff;

		.left-content {
			float: left;
			margin-bottom: 10px;
			padding: 10px;
			max-width: 80%;
			display: flex;
			align-items: center;
		}

		.right-content {
			float: right;
			margin-bottom: 10px;
			padding: 10px;
			max-width: 80%;
			display: flex;
			align-items: center;
		}
	}

	.clear-float {
		clear: both;
	}
	.noList {
		color: #9e9e9e;
		width: 100%;
		text-align: center;
		padding: 60px 0;
	}
    .status-row{
        display:flex;
        gap: 6px;
    }
	.condition-box {
		display: flex;
		gap: 10px;
		justify-content: center;
	}

	.condition-box>* {
		max-width: 300px;
	}
</style>