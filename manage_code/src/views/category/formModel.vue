<template>
	<div>
		<el-dialog modal-class="edit_form_modal" class="edit_form" v-model="formVisible" :title="formTitle" width="80%" destroy-on-close :fullscreen='false'>
			<el-form class="formModel_form" ref="formRef" :model="form" :rules="rules">
				<el-row >
					<el-col :span="12">
						<el-form-item label="菜名" prop="title">
							<el-input class="list_inp" v-model="form.title" placeholder="菜名"
                                type="text"
								:readonly="!isAdd||disabledForm.title?true:false" />
						</el-form-item>
					</el-col>

					<el-col :span="12">
						<el-form-item label="材料" prop="cailiao">
							<el-input class="list_inp" v-model="form.cailiao" placeholder="材料"
                                type="text"
								:readonly="!isAdd||disabledForm.cailiao?true:false" />
						</el-form-item>
					</el-col>

					<el-col :span="12">
						<el-form-item label="难度" prop="nandu">
							<el-input class="list_inp" v-model="form.nandu" placeholder="难度"
                                type="text"
								:readonly="!isAdd||disabledForm.nandu?true:false" />
						</el-form-item>
					</el-col>

					<el-col :span="12">
						<el-form-item label="做法" prop="zuofa">
							<el-input class="list_inp" v-model="form.zuofa" placeholder="做法"
                                type="text"
								:readonly="!isAdd||disabledForm.zuofa?true:false" />
						</el-form-item>
					</el-col>

					<el-col :span="12">
						<el-form-item label="风味" prop="fenwei">
							<el-input class="list_inp" v-model="form.fenwei" placeholder="风味"
                                type="text"
								:readonly="!isAdd||disabledForm.fenwei?true:false" />
						</el-form-item>
					</el-col>

					<el-col :span="12">
						<el-form-item label="时长" prop="shichang">
							<el-input class="list_inp" v-model="form.shichang" placeholder="时长"
                                type="text"
								:readonly="!isAdd||disabledForm.shichang?true:false" />
						</el-form-item>
					</el-col>

					<el-col :span="12">
						<el-form-item label="收藏人数" prop="substatus">
							<el-input class="list_inp" v-model.number="form.substatus" placeholder="收藏人数"
                                type="text"
								:readonly="!isAdd||disabledForm.substatus?true:false" />
						</el-form-item>
					</el-col>

					<el-col :span="12">
						<el-form-item label="点赞数" prop="dzs">
							<el-input class="list_inp" v-model.number="form.dzs" placeholder="点赞数"
                                type="text"
								:readonly="!isAdd||disabledForm.dzs?true:false" />
						</el-form-item>
					</el-col>

					<el-col :span="24">
						<el-form-item label="图片链接" prop="imgurl">
							<el-input v-model="form.imgurl" placeholder="图片链接" type="textarea"
							:readonly="!isAdd||disabledForm.imgurl?true:false"
							/>
						</el-form-item>
					</el-col>

				</el-row>
			</el-form>
			<template #footer v-if="isAdd||type=='logistics'||type=='reply'">
				<span class="formModel_btn_box">
					<el-button class="cancel_btn" @click="closeClick">取消</el-button>
					<el-button class="confirm_btn" type="primary" @click="save"
						>
						提交
					</el-button>
				</span>
			</template>
		</el-dialog>
	</div>
</template>
<script setup>
	import {
		reactive,
		ref,
		getCurrentInstance,
		nextTick,
		computed,
		defineEmits
	} from 'vue'
    import {
        useStore
    } from 'vuex';
	const moment = window.moment
    const store = useStore()
    const user = computed(()=>store.getters['user/session'])
	const context = getCurrentInstance()?.appContext.config.globalProperties;	
	const emit = defineEmits(['formModelChange'])
    const isAdmin = localStorage.getItem('isAdmin')||context.$toolUtil.storageGet("sessionTable")=='users'
	//基础信息
	const tableName = 'category'
	const formName = '菜单'
	//基础信息
	//form表单
	const form = ref({})
	const disabledForm = ref({
        title : false,
        imgurl : false,
        cailiao : false,
        nandu : false,
        zuofa : false,
        fenwei : false,
        shichang : false,
        substatus : false,
        dzs : false,
	})
	const formVisible = ref(false)
	const isAdd = ref(false)
	const formTitle = ref('')
	const rules = ref({
		title: [
		],
		imgurl: [
		],
		cailiao: [
		],
		nandu: [
		],
		zuofa: [
		],
		fenwei: [
		],
		shichang: [
		],
		substatus: [
			{ validator: context.$toolUtil.validator.intNumber, trigger: 'blur' },
		],
		dzs: [
			{ validator: context.$toolUtil.validator.intNumber, trigger: 'blur' },
		],
	})
	//表单验证
	
	const formRef = ref(null)
	const id = ref(0)
	const type = ref('')
	//获取唯一标识
	const getUUID =()=> {
      return new Date().getTime();
    }
	//重置
	const resetForm = () => {
		form.value = {
			title: '',
			imgurl: '',
			cailiao: '',
			nandu: '',
			zuofa: '',
			fenwei: '',
			shichang: '',
			substatus: '',
			dzs: '',

		}
	}
	//获取info
	const getInfo = ()=>{
		context?.$http({
			url: `${tableName}/info/${id.value}`,
			method: 'get'
		}).then(res => {
			let reg=new RegExp('../../../file','g')
			form.value = res.data.data
			formVisible.value = true
		})
	}
	const crossRow = ref('')
	const crossTable = ref('')
	const crossTips = ref('')
	const crossColumnName = ref('')
	const crossColumnValue = ref('')
	//初始化
	const init=(formId=null,formType='add',formNames='',row=null,table=null,statusColumnName=null,tips=null,statusColumnValue=null)=>{
		resetForm()
		if(formId){
			id.value = formId
			type.value = formType
		}
		if(formType == 'add'){
			isAdd.value = true
			formTitle.value = '新增' + formName
			formVisible.value = true
		}else if(formType == 'info'){
			isAdd.value = false
			formTitle.value = '查看' + formName
			getInfo()
		}else if(formType == 'edit'){
			isAdd.value = true
			formTitle.value = '修改' + formName
			getInfo()
		}
		else if(formType == 'cross'){
			isAdd.value = true
			formTitle.value = formNames
			// getInfo()
			for(let x in row){
				if(x=='title'){
					form.value.title = row[x];
					disabledForm.value.title = true;
					continue;
				}
				if(x=='imgurl'){
					form.value.imgurl = row[x];
					disabledForm.value.imgurl = true;
					continue;
				}
				if(x=='cailiao'){
					form.value.cailiao = row[x];
					disabledForm.value.cailiao = true;
					continue;
				}
				if(x=='nandu'){
					form.value.nandu = row[x];
					disabledForm.value.nandu = true;
					continue;
				}
				if(x=='zuofa'){
					form.value.zuofa = row[x];
					disabledForm.value.zuofa = true;
					continue;
				}
				if(x=='fenwei'){
					form.value.fenwei = row[x];
					disabledForm.value.fenwei = true;
					continue;
				}
				if(x=='shichang'){
					form.value.shichang = row[x];
					disabledForm.value.shichang = true;
					continue;
				}
				if(x=='substatus'){
					form.value.substatus = row[x];
					disabledForm.value.substatus = true;
					continue;
				}
				if(x=='dzs'){
					form.value.dzs = row[x];
					disabledForm.value.dzs = true;
					continue;
				}
			}
			if(row){
				crossRow.value = row
			}
			if(table){
				crossTable.value = table
			}
			if(tips){
				crossTips.value = tips
			}
			if(statusColumnName){
				crossColumnName.value = statusColumnName
			}
			if(statusColumnValue){
				crossColumnValue.value = statusColumnValue
			}
			formVisible.value = true
		}
	}
	//初始化
	//声明父级调用
	defineExpose({
		init
	})
	//关闭
	const closeClick = () => {
		formVisible.value = false
	}
	//富文本
	const editorChange = (e,name) =>{
		form.value[name] = e
	}
	//提交
	const save= async ()=>{
		var table = crossTable.value
		var objcross = JSON.parse(JSON.stringify(crossRow.value))
		let crossUserId = ''
		let crossRefId = ''
		let crossOptNum = ''
		formRef.value.validate(async (valid)=>{
			if(valid){
				if(type.value == 'cross'){
					if(crossColumnName.value!=''){
						if(!crossColumnName.value.startsWith('[')){
							for(let o in objcross){
								if(o == crossColumnName.value){
									objcross[o] = crossColumnValue.value
								}
							}
							//修改跨表数据
							await changeCrossData(objcross)
						}else{
							crossUserId = user.value.id
							crossRefId = objcross['id']
							crossOptNum = crossColumnName.value.replace(/\[/,"").replace(/\]/,"")
						}
					}
				}
				if(crossUserId&&crossRefId){
					form.value.crossuserid = crossUserId
					form.value.crossrefid = crossRefId
					let params = {
						page: 1,
						limit: 1000, 
						crossuserid:form.value.crossuserid,
						crossrefid:form.value.crossrefid,
					}
					context?.$http({
						url: `${tableName}/page`,
						method: 'get', 
						params: params 
					}).then(async (res)=>{
						if(res.data.data.total>=crossOptNum){
							context?.$toolUtil.message(`${crossTips.value}`,'error')
							return false
						}else{
							context?.$http({
								url: `${tableName}/${!form.value.id ? "save" : "update"}`,
								method: 'post', 
								data: form.value 
							}).then(async res=>{
								emit('formModelChange')
								context?.$toolUtil.message(`操作成功`,'success')
                                formVisible.value = false
							})
						}
					})
				}else{
					context?.$http({
						url: `${tableName}/${!form.value.id ? "save" : "update"}`,
						method: 'post', 
						data: form.value 
					}).then(async (res)=>{
						emit('formModelChange')
						context?.$toolUtil.message(`操作成功`,'success')
                        formVisible.value = false
					})
				}
			}else{
                context.$message.error('请完善信息')
            }
		})
	}
	//修改跨表数据
	const changeCrossData = async (row,key)=>{
        if(type.value == 'cross'){
			let data = row
			if(key){	//如果有指定key，则只更新key属性
				data = {
					id:row.id,
				}
				data[key] = row[key]
			}
            await context?.$http({
                url: `${crossTable.value}/update`,
                method: 'post',
                data: data
            }).then(res=>{})
        }
	}
</script>
<style lang="scss" scoped>
</style>
