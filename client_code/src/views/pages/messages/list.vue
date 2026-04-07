<template>
	<div class="message_view">
		<div class="back_view" v-if="centerType">
			<el-button class="back_btn" @click="backClick">返回</el-button>
		</div>
		<div class="section_title">
            <span>{{formName}}</span>
		</div>
		<div class="messages_list">
			<div class="add_view">
				<el-button class="add_btn" @click="addClick" v-if="btnAuth('messages','新增')">发表</el-button>
			</div>
			<div class="messages" v-for="(item,index) in list" :key="index" @mouseenter="messageEnter(index)"
				@mouseleave="messageLeave">
				<div class="messages_user">
					<img v-if="item.avatarurl" class="messages_user_avatar"
						:src="$config.url + item.avatarurl.split(',')[0]" alt="">
					<img v-else class="messages_user_avatar" src="@/assets/avatar.png" alt="">
					<span class="messages_user_name">用户：{{item.username}}</span>
				</div>
				<div class="messages_content" v-html="item.content"></div>
				<div class="messages_reply_view" v-if="item.reply">
					<el-divider content-position="center">回复</el-divider>
					<div class="meaages_reply" v-html="item.reply"></div>
				</div>
				<div class="messages_del_view">
					<div class="messages_del" @click="delClick(item.id)"
						v-if="messageShowIndex==index&&item.userid==userid">删除</div>
				</div>
				<el-divider v-if="index!=list.length - 1" />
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
		<el-dialog v-model="formVisible" :title="'发表'" width="50%" destroy-on-close>
			<el-form class="add_form" :model="form" label-width="80px">
				<el-row>
					<el-col :span="24">
						<el-form-item prop="content" label="内容">
							<editor :value="form.content"
								placeholder="请输入内容" class="editor" @change="contentChange"></editor>
						</el-form-item>
					</el-col>
				</el-row>
			</el-form>
			<template #footer>
				<span class="formModel_btn_box">
					<el-button class="formModel_cancel" @click="formVisible=false">关闭</el-button>
					<el-button class="formModel_confirm" type="primary" @click="save">发表</el-button>
				</span>
			</template>
		</el-dialog>
	</div>
</template>

<script setup>
	import {
		ref,
		nextTick,
		getCurrentInstance
	} from 'vue';
	import {
		useRoute,
		useRouter
	} from 'vue-router'
	const context = getCurrentInstance()?.appContext.config.globalProperties;
	//基础信息
	const tableName = 'messages'
	const formName = '留言板'
	const router = useRouter()
	const route = useRoute()
	//基础信息
	//权限验证
	const btnAuth = (e, a) => {
		return context?.$toolUtil.isAuth(e, a)
	}
	const list = ref([])
	const listLoading = ref(false)
	const listQuery = ref({
		page: 1,
		limit: 20,
		sort: 'addtime',
		order: 'desc'
	})
	const searchQuery = ref({})
	const total = ref(0)
	const userid = ref(0)
	const searchClick = () => {
		listQuery.value.page = 1
		getList()
	}
	const getList = () => {
		listLoading.value = true
		let params = JSON.parse(JSON.stringify(listQuery.value))
		context?.$http({
			url: `messages/list`,
			method: 'get',
			params: params
		}).then(res => {
			listLoading.value = false
			list.value = res.data.data.list
			total.value = res.data.data.total
		})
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
	//判断是否从个人中心跳转
	const centerType = ref(false)
	//返回
	const backClick = () => {
		router.push(`/index/${context?.$toolUtil.storageGet('frontSessionTable')}Center`)
	}
	const form = ref({
		content: '',
		userid: '',
		username: '',
		avatarurl: ''
	})
	const formVisible = ref(false)
	const resetForm = () => {
		form.value = {
			content: '',
			userid: context?.$toolUtil.storageGet('userid'),
			username: context?.$toolUtil.storageGet('frontName'),
			avatarurl: context?.$toolUtil.storageGet('headportrait') ? context?.$toolUtil.storageGet('headportrait') : ''
		}
	}
	//发表
	const addClick = () => {
		resetForm()
		formVisible.value = true
	}
	//富文本回调
	const contentChange = (e) => {
		form.value.content = e
	}
	const save = () => {
		if (form.value.content == '') {
			context?.$toolUtil.message('请输入内容', 'error')
			return false
		}
		context?.$http({
			url: 'messages/add',
			method: 'post',
			data: form.value
		}).then(res => {
			context?.$toolUtil.message(`发表成功`, 'success', () => {
				getList()
				formVisible.value = false
			})
		})
	}
	//删除
	const delClick = (id = null) => {
		if (id) {
			ElMessageBox.confirm(`是否删除选中留言`, '提示', {
				confirmButtonText: '是',
				cancelButtonText: '否',
				type: 'warning',
			}).then(() => {
				context?.$http({
					url: `messages/delete`,
					method: 'post',
					data: [id]
				}).then(res => {
					context?.$toolUtil.message('删除成功', 'success', () => {
						getList()
					})
				})
			}).catch(_ => {})
		}
	}
	//控制删除显示
	const messageShowIndex = ref(-1)
	const messageEnter = (e) => {
		messageShowIndex.value = e
	}
	const meeageLeave = () => {
		messageShowIndex.value = -1
	}
	const init = () => {
		if (route.query.centerType) {
			centerType.value = true
		}
		userid.value = context?.$toolUtil.storageGet('userid')
		getList()
	}
	init()
</script>

<style lang="scss">
/*总盒子*/
.message_view {
    width: 100%;
    padding: 0 7%;
    margin: 0 auto;
    position: relative;
    background: #FFFFFF;
    font-size: 16px;
    color: rgb(102, 102, 102);
}

/*列表盒子*/

/*新增盒子*/
.message_view .messages_list .add_view{
    width: 100%;
    text-align: left;
    margin: 0px 0px 20px;
}
/*新增按钮*/
.message_view .messages_list .add_view .add_btn{
    margin: 0px 10px 0px 0px;
    padding: 0px 24px;
    width: auto;
    height: 34px;
    font-size: 16px;
    color: rgb(255, 255, 255);
    border-radius: 4px;
    border: 0px;
    background: var(--theme);
    cursor: pointer;
}
/*item*/
.message_view .messages_list .messages{
    width: 100%;
    background: none;
    padding: 0px;
    margin-bottom:30px; 
    border-bottom: 0px solid var(--theme);
}
/*用户盒子*/
.message_view .messages_list .messages .messages_user{
    display: flex;
    align-items: center;
    /* background: var(--theme); */
    padding: 20px;
    background: none;
border-radius: 10px 10px 0px 0px;
    border: 1px solid var(--theme);
    border-bottom:0px;
}
/*头像*/
.message_view .messages_list .messages .messages_user .messages_user_avatar{
    width: 40px;
    height: 40px;
    border-radius: 50%;
    margin: 0px 10px 0px 0px;
}
/*用户名*/
.message_view .messages_list .messages .messages_user .messages_user_name{
    font-size: 16px;
    color: rgba(158, 158, 158, 1);
}
/*内容*/
.message_view .messages_list .messages .messages_content{
    width: 100%;
    padding: 20px 0px 20px 60px;
    text-align: left;
    background: none;
border-radius: 0px 0px 10px 10px;
    border: 1px solid var(--theme);
    border-top:0px;
}
/*回复盒子*/
.message_view .messages_list .messages .messages_reply_view{
    margin: 0px;
    text-align: left;
    border-radius: 0;
    padding: 14px;
    padding-bottom:0px;
    margin-top: 20px;
   border-top: 1px solid var(--theme);
       border-left: 1px solid var(--theme);
       border-right: 1px solid var(--theme);
    background:#F4F4F4;
 position: relative;
        border-radius:10px 10px 0px 0px;
}


/*线条样式*/
.message_view .messages_list .messages .messages_reply_view .el-divider--horizontal{
    border: none;
    background: none;
}
/*文字*/
.message_view .messages_list .messages .messages_reply_view .el-divider--horizontal .el-divider__text{
    font-size: 16px;
    position: relative;
    color: var(--theme);
    background: none;
}
/*回复内容*/
.message_view .messages_list .messages .messages_reply_view .meaages_reply{
    color: rgb(153, 153, 153);
}

/* nf9 */
/*按钮盒子*/
.message_view .messages_list .messages .messages_del_view{
    display:block;
    
    
    height: auto;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: flex-end;
     padding: 0px 14px 14px 14px;
    margin-bottom:20px;
       border-bottom: 1px solid var(--theme);
       border-left: 1px solid var(--theme);
       border-right: 1px solid var(--theme);
    background:#F4F4F4;
    border-radius:0px 0px 10px 10px;
    
}
/*删除按钮*/
.message_view .messages_list .messages .messages_del_view .messages_del{
    font-size: 16px;
    color: #fff;
    cursor: pointer;
    background: #000000;
    padding: 5px 20px;
    border-radius: 4px;
}
/*删除按钮-悬浮*/
.message_view .messages_list .messages .messages_del_view .messages_del:hover{
    background: rgba(245, 110, 95,.8);
}

/* nf20 */
.message_view .messages_list{
    width: 100%;
    margin: 30px auto 20px;
    border-radius: 0px;
    box-sizing: border-box;
  background: #FFFFFF;
box-shadow: 0px 0px 10px 0px rgba(0,0,0,0.3);
border-radius: 50px 50px 50px 0px;
    padding: 20px;
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    border: 2px solid #458C7A;
}
/*标题*/
.message_view .section_title {
    font-size: 26px;
    color: var(--theme);
    text-align: center;
    font-weight: 500;
    background:url('http://clfile.zggen.cn/20251022/e38740fd61084dddb04bbd89341bb04e.png')no-repeat center;
    
}
</style>