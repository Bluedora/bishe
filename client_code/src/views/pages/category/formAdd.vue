<template>
	<div class="edit_view">
        <div class="breadcrumb-wrapper" style="width: 100%;">
            <div class="bread_view">
                <el-breadcrumb separator="" class="breadcrumb">
                    <el-breadcrumb-item class="first_breadcrumb" :to="{ path: '/' }">首页</el-breadcrumb-item>
                    <el-breadcrumb-item class="second_breadcrumb" v-for="(item,index) in breadList" :key="index">{{item.name}}</el-breadcrumb-item>
                </el-breadcrumb>
            </div>
        </div>
		<el-form ref="formRef" :model="form" class="add_form" label-width="120px" :rules="rules">
			<el-row>
				<el-col :span="12">
					<el-form-item label="菜名" prop="title">
						<el-input class="list_inp"
                                  v-model="form.title"
                                  placeholder="菜名"
                                  type="text"
							      :readonly="!isAdd||disabledForm.title?true:false" />
					</el-form-item>
				</el-col>

				<el-col :span="12">
					<el-form-item label="材料" prop="cailiao">
						<el-input class="list_inp"
                                  v-model="form.cailiao"
                                  placeholder="材料"
                                  type="text"
							      :readonly="!isAdd||disabledForm.cailiao?true:false" />
					</el-form-item>
				</el-col>

				<el-col :span="12">
					<el-form-item label="难度" prop="nandu">
						<el-input class="list_inp"
                                  v-model="form.nandu"
                                  placeholder="难度"
                                  type="text"
							      :readonly="!isAdd||disabledForm.nandu?true:false" />
					</el-form-item>
				</el-col>

				<el-col :span="12">
					<el-form-item label="做法" prop="zuofa">
						<el-input class="list_inp"
                                  v-model="form.zuofa"
                                  placeholder="做法"
                                  type="text"
							      :readonly="!isAdd||disabledForm.zuofa?true:false" />
					</el-form-item>
				</el-col>

				<el-col :span="12">
					<el-form-item label="风味" prop="fenwei">
						<el-input class="list_inp"
                                  v-model="form.fenwei"
                                  placeholder="风味"
                                  type="text"
							      :readonly="!isAdd||disabledForm.fenwei?true:false" />
					</el-form-item>
				</el-col>

				<el-col :span="12">
					<el-form-item label="时长" prop="shichang">
						<el-input class="list_inp"
                                  v-model="form.shichang"
                                  placeholder="时长"
                                  type="text"
							      :readonly="!isAdd||disabledForm.shichang?true:false" />
					</el-form-item>
				</el-col>

				<el-col :span="12">
					<el-form-item label="收藏人数" prop="substatus">
						<el-input class="list_inp"
                                  v-model.number="form.substatus"
                                  placeholder="收藏人数"
                                  type="text"
							      :readonly="!isAdd||disabledForm.substatus?true:false" />
					</el-form-item>
				</el-col>

				<el-col :span="12">
					<el-form-item label="点赞数" prop="dzs">
						<el-input class="list_inp"
                                  v-model.number="form.dzs"
                                  placeholder="点赞数"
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
			<div class="formModel_btn_box">
				<el-button class="formModel_cancel" @click="backClick">取消</el-button>
				<el-button class="formModel_confirm"
                           @click="save"
                           type="success"
				>
					保存
				</el-button>
			</div>
		</el-form>
	</div>
</template>
<script setup>
	import {
		ref,
		getCurrentInstance,
		watch,
		onUnmounted,
		onMounted,
		nextTick,
		computed
	} from 'vue';
	import {
		useRoute,
		useRouter
	} from 'vue-router';
    import {
        useStore
    } from 'vuex';
    const store = useStore()
    const user = computed(()=>store.getters['user/session'])
    const moment = window.moment
	const context = getCurrentInstance()?.appContext.config.globalProperties;
	const route = useRoute()
	const router = useRouter()
	//基础信息
	const tableName = 'category'
	const formName = '菜单'
	//基础信息
	const breadList = ref([{
		name: formName
	}])
	//获取唯一标识
	const getUUID =()=> {
      return new Date().getTime();
    }
	//form表单
	const form = ref({
		title: '',
		imgurl: '',
		cailiao: '',
		nandu: '',
		zuofa: '',
		fenwei: '',
		shichang: '',
		substatus: 0,
		dzs: 0,
	})
	const formRef = ref(null)
	const id = ref(0)
	const type = ref('')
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
	const isAdd = ref(false)
	//表单验证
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
	//获取info
	const getInfo = ()=>{
		context?.$http({
			url: `${tableName}/info/${id.value}`,
			method: 'get'
		}).then(res => {
			let reg=new RegExp('../../../file','g')
			form.value = res.data.data
		})
	}
	const crossRow = ref('')
	const crossTable = ref('')
	const crossTips = ref('')
	const crossColumnName = ref('')
	const crossColumnValue = ref('')
	//初始化
	const init = (formId=null,formType='add',formNames='',row=null,table=null,statusColumnName=null,tips=null,statusColumnValue=null) => {
		if(formId){
			id.value = formId
			type.value = formType
		}
		if(formType == 'add'){
			isAdd.value = true
		}else if(formType == 'info'){
			isAdd.value = false
			getInfo()
		}else if(formType == 'edit'){
			isAdd.value = true
			getInfo()
		}
		else if(formType == 'cross'){
			isAdd.value = true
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
		}
	}
	//初始化
	//取消
	const backClick = () => {
		history.back()
	}
	//提交
	const save=()=>{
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
                            crossUserId = context?.$toolUtil.storageGet('userid')
                            crossRefId = objcross['id']
                            crossOptNum = crossColumnName.value.replace(/\[/,"").replace(/\]/,"")
                        }
                    }
                }
				if(crossUserId&&crossRefId){    //限制用户操作次数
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
							}).then(async (res)=>{
                                context?.$toolUtil.message(`操作成功`,'success')
                                history.back()
							})
						}
					})
				}else{
					context?.$http({
						url: `${tableName}/${!form.value.id ? "save" : "update"}`,
						method: 'post', 
						data: form.value 
					}).then(async (res)=>{
                        context?.$toolUtil.message(`操作成功`,'success')
                        history.back()
					})
				}
			}
		})
	}
	//修改跨表数据
	const changeCrossData=(row,key)=>{
        if(type.value == 'cross'){
            let data = row
            if(key){	//如果有指定key，则只更新key属性
                data = {
                    id:row.id,
                }
                data[key] = row[key]
            }
            context?.$http({
                url: `${crossTable.value}/update`,
                method: 'post',
                data: data
            }).then(res=>{})
        }
	}
	onMounted(()=>{
		type.value = route.query.type?route.query.type:'add'
		let row = null
		let table = null
		let statusColumnName = null
		let tips = null
		let statusColumnValue = null
		if(type.value == 'cross'){
			row = context?.$toolUtil.storageGet('crossObj')?JSON.parse(context?.$toolUtil.storageGet('crossObj')):{}
			table = context?.$toolUtil.storageGet('crossTable')
			statusColumnName = context?.$toolUtil.storageGet('crossStatusColumnName')
			tips = context?.$toolUtil.storageGet('crossTips')
			statusColumnValue = context?.$toolUtil.storageGet('crossStatusColumnValue')
		}
		init(route.query.id?route.query.id:null, type.value,'', row, table, statusColumnName, tips, statusColumnValue)
	})
    onUnmounted(()=>{
        Object.keys(localStorage).map(item=>{
            if(item.startsWith('cross')){
                localStorage.removeItem(item)
            }
        })
    })
</script>
<style lang="scss" scoped>
</style>
<style lang="scss">
.edit_view {
    width: 100%;
    padding: 0 7%;
    margin: 0 auto;
    position: relative;
    font-size:16px;
    color:#666;
}
.edit_view .add_form{
    width: 100%;
    margin: 30px auto;
  background: #FFFFFF;
border-radius: 50px 50px 50px 0px;
border: 2px solid #458C7A;
    padding:20px;
}
.edit_view .add_form .el-form-item{
    margin: 0px 0px 20px;
    display: flex;
}
.edit_view .add_form .el-form-item .el-form-item__label{
    width: 150px;
    background: none;
    text-align: right;
    display: block;
    font-size: 16px;
    color: var(--theme);
    font-weight: 500;
}
.edit_view .add_form .el-form-item .el-form-item__content{
    display: flex;
    justify-content: flex-start;
    align-items: center;
    flex-wrap: wrap;
    width: calc(100% - 120px);
}






.edit_view .add_form .el-form-item .el-form-item__content .el-textarea{
    border: 0px solid rgba(226, 227, 229, 1);
}




.edit_view .add_form .formModel_btn_box{
    display: flex;
    align-items: center;
    width: 100%;
    padding: 10px 0px 10px 0px;
    margin: 40px 0px 0px;
    justify-content: center;
}

.edit_view .add_form .formModel_btn_box .formModel_confirm{
    margin: 0px 0px 0px 30px;
    padding: 0px 24px;
    width: auto;
    height: 36px;
    font-size: 16px;
    color: rgb(255, 255, 255);
   border-radius: 30px 30px 30px 0px;
    border: 0px;
    background: var(--theme);
    cursor: pointer;
}
.edit_view .add_form .formModel_btn_box .formModel_confirm:hover{
    background: var(--theme);
}

.edit_view .add_form .formModel_btn_box .formModel_cancel{
    margin: 0px 0px 0px 30px;
    padding: 0px 24px;
    width: auto;
    height: 36px;
    font-size: 16px;
    color: #fff;
    border-radius: 30px 30px 30px 0px;
    border: 0px;
    background: rgba(188, 188, 188, 1);
    cursor: pointer;
}
.edit_view .add_form .formModel_btn_box .formModel_cancel:hover{
}


.edit_view .add_form .formModel_btn_box .formModel_face{
    margin: 0px 0px 0px 30px;
    padding: 0px 20px;
    width: auto;
    height: 36px;
    font-size: 16px;
    color: rgb(255, 255, 255);
   border-radius: 30px 30px 30px 0px;
    border: 0px;
    background: var(--theme);
    cursor: pointer;
    order: -1;
}
.edit_view .add_form .formModel_btn_box .formModel_face:hover{
}


.edit_view .list_inp .el-input__wrapper{
    height: 36px;
   
    
}
.edit_view .el-input__wrapper{
 box-shadow:none!important;
 border:1px solid var(--theme);
}
.edit_view .el-select__wrapper{
  box-shadow:none!important;
 border:1px solid var(--theme);
}

.edit_view .add_form .el-form-item .el-form-item__content .el-textarea .el-textarea__inner{
    width: 100%;
    min-height: 150px;
    padding: 12px;
 border:1px solid var(--theme);
    border-radius: 4px;
    color: #666;
    font-size: 16px;

}

.edit_view .add_form .el-form-item .el-form-item__content .el-upload--picture-card{
 
    cursor: pointer;
    border-radius: 5px 5px 5px 5px;
border: 1px solid var(--theme);
}

.edit_view .editor-box{
 box-shadow:none!important;
 border:1px solid var(--theme);
}
</style>