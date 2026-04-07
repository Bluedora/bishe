<template>
    <div class="register_view">

<div class="form" style="z-index: 1;">
    <div class="logo"></div>
    <div class="projectName">{{projectName}}注册</div>
			<div class="register_form">
				<div class="list_item">
					<div class="list_label">用户账号：</div>
					<el-input class="list_inp"
						 v-model="registerForm.yonghuzhanghao"
						 placeholder="请输入用户账号"
						 type="text"
						/>
				</div>
				<div class="list_item">
					<div class="list_label">密码：</div>
					<el-input class="list_inp"
						 v-model="registerForm.mima"
						 placeholder="请输入密码"
						 type="password"
					     show-password
					 />
				</div>
				<div class="list_item">
					<div class="list_label">确认密码：</div>
					<el-input class="list_inp" v-model="registerForm.mima2" type="password" placeholder="请输入确认密码" show-password />
				</div>
				<div class="list_item">
					<div class="list_label">用户姓名：</div>
					<el-input class="list_inp"
						 v-model="registerForm.yonghuxingming"
						 placeholder="请输入用户姓名"
						 type="text"
						/>
				</div>
				<div class="list_item">
					<div class="list_label">性别：</div>
					<el-select
						class="list_sel"
						v-model="registerForm.xingbie"
						placeholder="请选择性别"
						>
						<el-option v-for="item in yonghuxingbieLists" :label="item" :value="item"></el-option>
					</el-select>
				</div>
				<div class="list_item">
					<div class="list_label">头像：</div>
					<div class="list_file_list">
						<uploads
							action="file/upload"
							tip="请上传头像"
							:fileUrls="registerForm.touxiang?registerForm.touxiang:''"
							@change="touxiangUploadSuccess">
						</uploads>
					</div>
				</div>
				<div class="list_item">
					<div class="list_label">手机号码：</div>
					<el-input class="list_inp"
						 v-model="registerForm.shoujihaoma"
						 placeholder="请输入手机号码"
						 type="text"
						/>
				</div>
				<div class="list_item">
					<div class="list_label">密保问题：</div>
					<el-input class="list_inp"
						 v-model="registerForm.pquestion"
						 placeholder="请输入密保问题"
						 type="text"
						/>
				</div>
				<div class="list_item">
					<div class="list_label">密保答案：</div>
					<el-input class="list_inp"
						 v-model="registerForm.panswer"
						 placeholder="请输入密保答案"
						 type="text"
						/>
				</div>
				<div class="list_item">
					<div class="list_label">人群：</div>
					<el-select
						class="list_sel"
						v-model="registerForm.renqun"
						placeholder="请选择人群"
						>
						<el-option v-for="item in yonghurenqunLists" :label="item" :value="item"></el-option>
					</el-select>
				</div>
			</div>

    <div class="back" @click="close">已有账号，直接登录</div>
    <el-button class="register" @click="handleRegister">注册</el-button>
    
    <div class="form-circle1"></div>
    <div class="form-circle2"></div>
</div>

<div class="circle1"></div>
<div class="circle2"></div>

	</div>
</template>
<script setup>
	import {
		ref,
		getCurrentInstance,
		nextTick,
		onMounted,
	} from 'vue';
	const context = getCurrentInstance()?.appContext.config.globalProperties;
	const projectName = context.$project.projectName
	//获取注册类型
	import { useRoute } from 'vue-router';
	const route = useRoute()
	const tableName = ref('yonghu')

	//公共方法
	const getUUID=()=> {
		return new Date().getTime();
	}
	const registerForm = ref({
        xingbie: '',
        renqun: '',
        vip: '',
	})
	const yonghuxingbieLists = ref([])
	const yonghurenqunLists = ref([])
	const init=()=>{
		yonghuxingbieLists.value = "男,女".split(',')
		yonghurenqunLists.value = "健身增肌人群,普通健康人群,减脂减肥人群".split(',')
	}
    const touxiangUploadSuccess=(fileUrls)=> {
        registerForm.value.touxiang = fileUrls;
    }

	//注册按钮
	const handleRegister = () => {
		let url = tableName.value +"/register";
		if(registerForm.value.mima!=registerForm.value.mima2){
			context?.$toolUtil.message('两次密码输入不一致','error')
			return false
		}
		if(registerForm.value.touxiang!=null){
			registerForm.value.touxiang = registerForm.value.touxiang.replace(new RegExp(context?.$config.url,"g"),"");
		}
		if(registerForm.value.shoujihaoma&&(!context?.$toolUtil.isMobile(registerForm.value.shoujihaoma))){
			context?.$toolUtil.message(`手机号码应输入手机格式`,'error')
			return false
		}
		if(registerForm.value.maxPasswordWrong&&(!context?.$toolUtil.isIntNumer(registerForm.value.maxPasswordWrong))){
			context?.$toolUtil.message(`最大密码输错次数应输入整数`,'error')
			return false
		}
		if(registerForm.value.isLocked&&(!context?.$toolUtil.isIntNumer(registerForm.value.isLocked))){
			context?.$toolUtil.message(`用户锁定状态应输入整数`,'error')
			return false
		}
		if(registerForm.value.jf&&(!context?.$toolUtil.isNumber(registerForm.value.jf))){
			context?.$toolUtil.message(`积分应输入数字`,'error')
			return false
		}
		if(registerForm.value.money&&(!context?.$toolUtil.isNumber(registerForm.value.money))){
			context?.$toolUtil.message(`余额应输入数字`,'error')
			return false
		}
		context?.$http({
			url:url,
			method:'post',
			data:registerForm.value
		}).then(res=>{
			context?.$toolUtil.message('注册成功','success', obj=>{
				context?.$router.push({
					path: "/login"
				});
			})
		})
	}
	//返回登录
	const close = () => {
		context?.$router.push({
			path: "/login"
		});
	}
	init()
	onMounted(()=>{

	})
</script>
<style lang="scss">
	.register_view {
        background-image: url("http://clfile.zggen.cn/20251018/30b3a8e7cf6d4606bf3a5f68daaefb97.gif")!important;
	}
.register_view {
   
  background-color:none;
    
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
      background-size: cover;
  background-position: center;
  background-attachment: fixed;
    min-height:100vh ;
}

.register_view .form {
    background: #fcfcf4;
    width: 700px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    padding: 50px 60px 30px 30px;
    border-radius: 24px;
    position: relative;
    overflow: hidden;
    text-align: center;
}

.register_view .projectName {
    font-size: 24px;
    font-weight: 700;
    width: 100%;
    text-align: center;
    margin-top: 20px;
    color:#FFFFFF;
}
.register_view .logo {
    background: url(http://clfile.zggen.cn/20250725/889d208e5ddd4107bce6600713cdf6d1.webp);
    background-size: 100% 100%;
    width: 80px;
    height: 80px;
    animation: float 3s ease-in-out infinite;
    margin: 0 auto;
}
@keyframes float{
    0%, 100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-10px);
    }
}

.register_view .circle1 {
    position: absolute;
    left: 100px;
    top: 100px;
    background: #daf4dc;
    width: 200px;
    height: 200px;
    border-radius: 50%;
    z-index: 1;
    animation: float 4s ease-in-out infinite;
}

.register_view .circle2 {
    position: absolute;
    right: 100px;
    bottom: 100px;
    background: #EBEFD9;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    z-index: 0;
    animation: float 5s ease-in-out infinite;
}
.register_view .form-circle1 {
    position: absolute;
    right: -34px;
    top: -32px;
    background: #dff6e9;
    width: 140px;
    height: 140px;
    border-radius: 50%;
    z-index: -1;
}

.register_view .form-circle2 {
    position: absolute;
    left: -34px;
    bottom: -32px;
    background: #f7efeb;
    width: 140px;
    height: 140px;
    border-radius: 50%;
    z-index: -1;
}


.register_view .register_form {
    text-align: left;
    display: flex;
    flex-direction: column;
    gap: 20px;
    margin-top: 40px;
    padding: 0 50px;
}

.register_view .list_item {
    display: flex;
    align-items: center;
}

.register_view .list_label {
    width: 100%;
    text-align: right;
}

.register_view .list_code {
    display: flex;
}

.register_view .list_code_item {display: flex;gap: 30px;}

.register_view .register {
    background: var(--theme);
    border: none;
    color: #fff;
    width: 30%;
    margin-top: 30px;
    margin-right:auto;
    height: 40px;
    font-size: 18px;
    border: 1px solid #000000;
}

.register_view .back {
    width: 30%;
    margin: 20px auto;
    display:flex;
    color:#FFFFFF;
    align-items:center;
}
.register_view  .form {  
    background:#FFFFFF!important;
}
.circle1 {
    display:none;
}

.circle2 {
    display:none;
    
}

.register_view .logo {
    display:none;
    
}

.form-circle1 {
    display:none;
    
}

.form-circle2 {
    display:none;
    
}
.register_view .register_form {
    display:block!important;
}

.register_view .list_item {
    width:100%!important;
    display: flex; 
    flex-direction: column; 
    margin-top:40px;
}

.register_view .list_label {
    width:100%!important;
    text-align: left!important;
}

.register_view .el-input.list_inp {
    width:100% !important;
}
.register_view .el-input.el-input--prefix.el-input--suffix.el-date-editor.el-date-editor--date.list_date.el-tooltip__trigger.el-tooltip__trigger {
}

.register_view .el-input.el-input--prefix.el-input--suffix.el-date-editor.el-date-editor--date.list_date.el-tooltip__trigger.el-tooltip__trigger {
    width:100%!important;
}

.register_view .el-select.list_sel {
    width:100% !important;
 
}

.register_view .list_file_list {
    width:100%;
}

.register_view .upload-demo {
    margin-right:auto!important;
}



.register_view .list_label {
    font-family: Source Han Sans, Source Han Sans;
font-weight: 400;
font-size: 14px;
color: #9CA3AF;
line-height: 12px;
text-align: left;
font-style: normal;
text-transform: none;
margin-bottom:5px;
}

.register_view .register_form {
  overflow-y: auto!important;  
      
  scrollbar-width: none; 
  -ms-overflow-style: none; 
    height:400px;
    width: 100%;
}

.register_view .list_item {
    margin-left:120px;
    align-items:flex-start!important;
}

.register_view .form {

    overflow-y: auto !important;
    display: block !important;
    z-index: 1000;
    
}
.register_view .form {
    overflow-x: hidden !important; 
    overflow-y: auto !important;
    display: block !important;
    z-index: 1000;
    
    background:#FFFFFF!important;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    padding: 50px 60px 30px 30px;
    border-radius: 24px;
    position: relative;
    text-align: center;
}
.register_view .form {
    width: 550px !important;
    height: 650px !important;
    margin-left: 20px !important;
    margin-top: 10px !important;
     background:rgba(145,183,172,0.5)!important;
      border: 2px solid #FFFFFF;
        box-shadow:none!important;
    padding:0px;
  
  scrollbar-width: none; 
  -ms-overflow-style: none; 

border-radius: 20px 20px 20px 20px!important;
}


.register_view .list_item {
  margin:20px auto!important;
  width:90%!important;
  padding:1px;
  padding-left:17px;
}
.register_view .list_item {
  display: flex;
  flex-direction: row; 
   align-items: center!important; 
  margin-top: 40px;
background: #FFFFFF!important;
border-radius: 5px 5px 5px 5px!important;
border: 1px solid #13090A;
}



.register_view .list_label {
  width: 15%!important;
  min-width: 15%!important;
  height:100%!important;
 color: #000000;
}

.register_view .el-input__wrapper {
  border:0px!important;
  box-shadow:none;
}

.register_view .el-input.list_inp {
    width: 85%!important;
  min-width: 85%!important;
}



.register_view .el-select__wrapper.el-tooltip__trigger.el-tooltip__trigger {
  border:0px!important;
  box-shadow:none;
}

.register_view .list_label{
    width:25%!important;
    min-width:25%!important; 
}
.register_view .el-input.list_inp {
    width: 75% !important;
    min-width: 75% !important;
}

.register_view .form{
    display:flex!important;
    flex-wrap:wrap;
}
</style>