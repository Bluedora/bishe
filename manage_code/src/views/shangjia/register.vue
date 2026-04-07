<template>
	<div class="register_view">
<div class="backgif">
          <div class="rightimg">
</div>
<div class="form" style="z-index: 1;">
    <div class="logo"></div>
    <div class="projectName">{{projectName}}注册</div>
			<div class="register_form">
				<div class="list_item">
					<div class="list_label">商家账号：</div>
					<el-input class="list_inp"
						 v-model="registerForm.shangjiazhanghao"
						 placeholder="请输入商家账号"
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
					<div class="list_label">商家姓名：</div>
					<el-input class="list_inp"
						 v-model="registerForm.shangjiaxingming"
						 placeholder="请输入商家姓名"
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
						<el-option v-for="item in shangjiaxingbieLists" :label="item" :value="item"></el-option>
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
					<div class="list_label">营业执照：</div>
					<div class="list_file_list">
						<uploads
							action="file/upload"
							tip="请上传营业执照"
							:fileUrls="registerForm.yingyezhizhao?registerForm.yingyezhizhao:''"
							@change="yingyezhizhaoUploadSuccess">
						</uploads>
					</div>
				</div>
			</div>

    <el-button class="register" @click="handleRegister">注册</el-button>
    <div class="back" @click="close">已有账号，直接登录</div>
    <div class="form-circle1"></div>
    <div class="form-circle2"></div>
</div>
  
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
	const tableName = ref('shangjia')
	
	//公共方法
	const getUUID=()=> {
		return new Date().getTime();
	}
	const registerForm = ref({
        xingbie: '',
	})
	const shangjiaxingbieLists = ref([])
	const init=()=>{
		shangjiaxingbieLists.value = "男,女".split(',')
	}
    const touxiangUploadSuccess=(fileUrls)=> {
        registerForm.value.touxiang = fileUrls;
    }
    const yingyezhizhaoUploadSuccess=(fileUrls)=> {
        registerForm.value.yingyezhizhao = fileUrls;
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
		if(registerForm.value.yingyezhizhao!=null){
			registerForm.value.yingyezhizhao = registerForm.value.yingyezhizhao.replace(new RegExp(context?.$config.url,"g"),"");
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
        background-image: url("http://clfile.zggen.cn/20250725/fb77905eda474cf29de2854b7bbfed30.webp")!important;
	}
.register_view {
   
    background: linear-gradient( 135deg, #F2FFAE 0%, #D0DAD3 8%, #C0CCCC 100%);
    
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
     

      background-size: cover;
  background-position: center;
  background-attachment: fixed;
   height:100vh ;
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
    
    text-align: center;
    margin-top: 20px;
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

}

.register_view .list_label {
    text-align: right;
}

.register_view .list_code {
    display: flex;
}

.register_view .list_code_item {display: flex;gap: 20px;}

.register_view .register {
    background: var(--theme);
    border: none;
    color: #fff;
    width: 60%;
    margin-top: 30px;
    height: 40px;
    font-size: 18px;
}

.register_view .back {
    width: 50%;
    margin: 20px auto;
}
.register_view .backgif {
   width: 1107px;
  height: 1080px;

}
.register_view  .form {
   width:813px!important;
    height: 1080px;
  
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
 
    display: flex; 

    margin-top:40px;
}

.register_view .list_label {
    text-align: left!important;
}

.register_view .el-input.list_inp {
    width:50% !important;
}
.register_view .el-input.el-input--prefix.el-input--suffix.el-date-editor.el-date-editor--date.list_date.el-tooltip__trigger.el-tooltip__trigger {
}

.register_view .el-input.el-input--prefix.el-input--suffix.el-date-editor.el-date-editor--date.list_date.el-tooltip__trigger.el-tooltip__trigger {

}

.register_view .el-select.list_sel {

 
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
    height:400px;
  overflow-y: auto!important;  
     
  scrollbar-width: none; 
  -ms-overflow-style: none; 
}

.register_view .list_item {
    margin-left:120px;
    align-items:flex-start!important;
}

.register_view .form {

    z-index: 1000;
    
}
.register_view .form {

    
    z-index: 1000;
    
    background:#FFFFFF!important;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    padding: 50px 60px 30px 30px;
    border-radius: 24px;
    position: relative;
    text-align: center;
}
.register_view .form {
    width: 600px !important;
    height: 611px !important;
    margin-left: 20px !important;
    margin-top: 10px !important;
    background: #FFFFFF !important;
        box-shadow:none!important;
    padding:0px;
  
  scrollbar-width: none; 
  -ms-overflow-style: none; 
}
.register_view .backgif {
   
  width: 1180px !important;  
  height: 627px !important;   
  
  

  padding: 10px;

  
  border-radius: 30px;
  margin: 160px auto;
  box-sizing: border-box; 
}

.register_view .list_item {
  margin:20px auto!important;
  padding:1px;
  padding-left:5px;
}
.register_view .list_item {
  display: flex;


  margin-top: 40px;
background: #FFFFFF!important;
border-radius: 5px 5px 5px 5px!important;
    box-shadow: 0 0 0 1px var(--el-input-border-color, var(--el-border-color)) inset;
}



.register_view .list_label {
 color: #000000;
}

.register_view .el-input__wrapper {
  border:0px!important;
  box-shadow:none;
}




.register_view .el-select__wrapper.el-tooltip__trigger.el-tooltip__trigger {
  border:0px!important;
  box-shadow:none;
}
.register_view .el-input.list_inp{
    border-radius: 5px 5px 5px 5px;
border: 1px solid #E7EAE9;
}
.register_view .el-input.el-input--prefix.el-input--suffix.el-date-editor.el-date-editor--date.list_date.el-tooltip__trigger.el-tooltip__trigger{
      border-radius: 5px 5px 5px 5px;
border: 1px solid #E7EAE9;
}
.register_view .el-select.list_sel{
   border-radius: 5px 5px 5px 5px;
border: 1px solid #E7EAE9;
}

.register_view .list_code_item{
    border-radius: 5px 5px 5px 5px;
border: 1px solid #E7EAE9;
}
.register_view .list_item{
   border:none!important;
   box-shadow:none;
}
.register_view .register{

background: linear-gradient( 136deg, #F2FFAE 0%, #C2CBCA 100%);
    color:#000000;
   border-radius: 10px 10px 10px 10px;
}

.register_view .rightimg {
    width:450px;
    height:550px;
    border-radius:20px;
    background:url(http://clfile.zggen.cn/20250905/e13654edfb0c408e94a59ffc9e43dce0.png) no-repeat;
    background-size:cover;
   
}
.register_view .backgif{
    background:#FFF!important;
    display:flex!important;
    align-items:center!important;
   justify-content: space-between!important;
 padding:0px 50px!important;
}

.register_view  .list_label {
    width:20%;
    margin-top:auto;
    margin-bottom:auto!important;
    background: #FFFFFF;
border-radius: 90px 90px 90px 90px;
    height:30px;
    line-height:30px!important;
    text-align:center!important;
}

.register_view  .list_item {
background: #F7F7F7!important;
border-radius: 10px 10px 0px 0px!important;
gap:10px;
}

.register_view  .el-input__wrapper {
    background:none;
    box-shadow:none!important;
    border:none!important;
}

.register_view .el-input.list_inp {
border:none!important;
}

.register_view .el-select.list_sel {
    border:none!important;
    
}

.register_view .el-select__wrapper.el-tooltip__trigger.el-tooltip__trigger{
    background:none;
}
.register_view .el-input.el-input--prefix.el-input--suffix.el-date-editor.el-date-editor--date.list_date.el-tooltip__trigger.el-tooltip__trigger{
border:none;
}



.register_view .list_code_item{
    border:none;
    margin-left:auto;
}

.register_view  .rightimg {
    width: 550px;
    height: 673px;
    border-radius: 20px;
  
    background-size: cover;
}
.register_view  .backgif {
        width: 1400px !important;
    height: 753px !important;
    padding: 0px 80px 0px 50px !important;
}

</style>