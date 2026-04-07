<template>
    <div class="login_view">

 <div class="form" style="z-index: 1;">
    <div class="logo"></div>
    <div class="projectName">{{projectName}}</div>
    <div class="tip">请登录以继续</div>
     
				<div class="form-item roles" v-if="userList.length>1">
					<div class="role" :style="{'width':'calc(100% / '+userList.length+')'}"
						:class="loginForm.role==item.roleName?'tabActive':''" v-for="(item,index) in userList"
						:key="index" @click="tabClick(item.roleName)">{{item.roleName}}</div>
				</div>

 
				<div class="form-item userName" v-if="loginType==1">
					<div class="label">
						账号：
					</div>
					<el-input class="item-input" v-model="loginForm.username" placeholder="请输入账号" name="username" />
				</div>

   
				<div class="form-item password" v-if="loginType==1">
					<div class="label">
						密码：
					</div>
					<el-input class="item-input" v-model="loginForm.password" type="password" show-password placeholder="请输入密码" @keydown.enter.native="handleLogin"  />
				</div>



        <div class="forget-row">
        <div class="register-row">
                    <el-button class="register" @click="handleRegister('yonghu')">注册用户</el-button>

        </div>
				<el-button class="forget" @click="handleForget">忘记密码</el-button>

    </div>
				<el-button class="login" v-if="loginType==1" @click="handleLogin">登录</el-button>
				<el-button class="login" v-if="loginType==2" @click="handleFaceLogin">面容认证</el-button>

				<div v-if="loginType==1" @click="loginType=2" class="face">面容ID登录</div>
				<div v-if="loginType==2" @click="loginType=1" class="face">账号密码登录</div>


    <div class="form-circle1"></div>
    <div class="form-circle2"></div>
</div>
<div class="circle1"></div>
<div class="circle2"></div>   


    </div>
    <imgAdd ref="faceImg" @imgChange="imgChange"></imgAdd>
</template>
<script setup>
	import {
		ref,
		getCurrentInstance,
		nextTick,
		onMounted,
	} from "vue";
	import {
		useStore
	} from 'vuex';
	const store = useStore()
    const projectName = ref(`基于SpringBoot的个性化营养感知订餐系统的设计与实现`)
	import menu from '@/utils/menu'
	const userList = ref([])
	const menus = ref([])
	const loginForm = ref({
		role: '',
		username: '',
		password: ''
	})
	const tableName = ref('')
	const loginType = ref(1)
	const context = getCurrentInstance()?.appContext.config.globalProperties;
	import imgAdd from '@/components/img'
	//面容ID登录
	const faceImg = ref(null)
	
	const handleFaceLogin=()=>{
		if (userList.value.length > 1) {
			if (!loginForm.value.role) {
				context?.$toolUtil.message('请选择角色', 'error')
				return;
			}
			for (let i = 0; i < menus.value.length; i++) {
				if (menus.value[i].roleName == loginForm.value.role) {
					tableName.value = menus.value[i].pathName||menus.value[i].tableName;
				}
			}
		} else {
			tableName.value = userList.value[0].pathName||userList.value[0].tableName;
			loginForm.value.role = userList.value[0].roleName;
		}
		nextTick(()=>{
			faceImg.value.onTake()
		})
	}
	const imgChange=(e)=>{
		const loading = ElLoading.service({
		    lock: true,
		    text: 'Loading',
		    background: 'rgba(0, 0, 0, 0.7)',
		})
		context?.$http({
			url: `${tableName.value}/faceLogin?face=${e}`,
			method: 'post'
		}).then(res => {
			if (loading) loading.close()
			context?.$toolUtil.storageSet("frontToken", res.data.token);
			context?.$toolUtil.storageSet("frontRole", loginForm.value.role);
			context?.$toolUtil.storageSet("frontSessionTable", tableName.value);
			store.dispatch('user/getSession')
			let path = context?.$toolUtil.storageGet('toPath')
			if (path) {
				context?.$router.replace(path)
				return
			}
			context?.$router.replace(`/index/${tableName.value}Center`)
		},err=>{
			if (loading) loading.close()
			context?.$toolUtil.message(data.msg, 'error')
		})
	}
	//注册
    const handleRegister = (tableName) => {
    	context?.$router.push(`/${tableName}Register`)
    }
	//登录用户tab切换
	const tabClick = (role) => {
		loginForm.value.role = role
	}
	const handleLogin = () => {
		if (!loginForm.value.username) {
			context?.$toolUtil.message('请输入用户名', 'error')
			return;
		}
		if (!loginForm.value.password) {
			context?.$toolUtil.message('请输入密码', 'error')
			return;
		}
		if (userList.value.length > 1) {
			if (!loginForm.value.role) {
				context?.$toolUtil.message('请选择角色', 'error')
				verifySlider.reset()
				return;
			}
			for (let i = 0; i < menus.value.length; i++) {
				if (menus.value[i].roleName == loginForm.value.role) {
					tableName.value = menus.value[i].pathName||menus.value[i].tableName;
				}
			}
		} else {
			tableName.value = userList.value[0].pathName||userList.value[0].tableName;
			loginForm.value.role = userList.value[0].roleName;
		}
		login()
	}
	const login = () => {
		context?.$http({
			url: `${tableName.value}/login?username=${loginForm.value.username}&password=${loginForm.value.password}`,
			method: 'post'
		}).then(res => {
			context?.$toolUtil.storageSet("frontToken", res.data.token);
			context?.$toolUtil.storageSet("frontRole", loginForm.value.role);
			context?.$toolUtil.storageSet("frontSessionTable", tableName.value);
			store.dispatch('user/getSession')
			let path = context?.$toolUtil.storageGet('toPath')
			if (path && path!='/login') {
				context?.$router.replace(path)
				context?.$toolUtil.storageRemove('toPath')
				return
			}
			context?.$router.replace(`/index/${tableName.value}Center`)
		},err=>{
		})
	}
	//忘记密码
	const handleForget = () => {
		context?.$router.push({
			name: 'forget'
		})
	}
	//获取菜单
	const getMenu= async ()=> {
		let arr = menu.list()
		if(!arr){
			let res = await context?.$http.get("menu/list")
			context?.$toolUtil.storageSet("menus", res.data.data.list[0].menujson);
			arr = JSON.parse(res.data.data.list[0].menujson)
		}
		menus.value = arr
		for (let i = 0; i < menus.value.length; i++) {
			if (menus.value[i].hasFrontLogin=='是') {
				userList.value.push(menus.value[i])
			}
		}
    }
	//初始化
	const init = async () => {
		await getMenu();
		loginForm.value.role = userList.value[0].roleName
	}
	onMounted(()=>{
		init()

	})
</script>

<style lang="scss">
	.login_view {
        background-image: url("http://clfile.zggen.cn/20251018/95a425a3b95744369ac94d3ee03ac655.gif")!important;
	}
.login_view {
    background-color:none;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items:center;
    position: relative;
    overflow: hidden;
    background-size:100% 100%;
    background-repeat:no-repeat;
}

.login_view .form {
    box-shadow: none;
    padding: 10px;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
    position: relative;
    overflow: hidden;
}

.login_view .projectName {
width: 100%;
height: auto;
font-family: Source Han Sans, Source Han Sans!important;
font-weight: 500!important;
font-size: 28px;
color: #FFFFFF;
line-height: 1.3;
text-align: center;
font-style: normal;
text-transform: none;
}

.login_view .tip {
    font-size: 14px;
    width: 100%;
    text-align: center;
    margin-top: 10px;
    color: #666;
}

.login_view .form-item {
   
    display: flex;
    align-items: center;
    margin-top: 20px;
    border: 1px solid #eee;
    padding: 0px;
    border-radius: 5px;
    line-height: 40px;
}

.login_view .el-input__wrapper {
    border: none;
    outline: none;
    box-shadow: none!important;
    padding:0px 11px!important;
    background:none!important;
}

.login_view .label {
    background: #eaf7f3;
    color: #7ab8a3;
    padding: 0 10px;
}

.login_view .code-info {
    width: 120px;
    background-image: linear-gradient(135deg, #98D7C2 0%, #E8C7C7 100%);
    flex-shrink: 0;
    display: flex;
    justify-content: space-around;
    font-size: 20px;
    position: absolute;
    right: -140px;
    border-radius: 10px;
}

.login_view .form-item.code {
    margin-right: 140px;
    position: relative;
}

.login_view .form-item.roles {
    position: relative;
    background: none;
    display: flex;
    gap: 20px;
    padding: 0 5px;
    margin-top: 50px;
}

.login_view .el-radio.role {
    background: #fff;
    border: 1px solid #eee;
    padding: 10px;
    flex: 1;
    margin-right: 0;
    border-radius: 8px;
}

.login_view .form-item.roles:before {
    content: '选择角色';
    position: absolute;
    top: -40px;
    left: 0;
}

.login_view .login {
    width: 100%;
    margin-top: 20px;
    height: 50px;
    background: var(--theme);
    border: none;
    color: #fff;
    font-size: 18px;
}
.login_view .el-button.face{
    width: 100%;
    margin-top: 20px;
    height: 50px;
    background: var(--theme);
    border: none;
    color: #fff;
    font-size: 18px;
    margin-left: 0;
}

.login_view .forget-row {
    width: 100%;
    display: flex;
    justify-content: space-between;
    margin-top: 20px;
}

.login_view .register {
    background: none;
    border: none;
}

.login_view .forget {
    background: none;
    border: 0;
}

.login_view .form-circle1 {
    position: absolute;
    right: -34px;
    top: -32px;
    background: #dff6e9;
    width: 140px;
    height: 140px;
    border-radius: 50%;
    z-index: -1;
}

.login_view .form-circle2 {
    position: absolute;
    left: -34px;
    bottom: -32px;
    background: #f7efeb;
    width: 140px;
    height: 140px;
    border-radius: 50%;
    z-index: -1;
}

.login_view .logo {
    background: url(http://clfile.zggen.cn/20250725/889d208e5ddd4107bce6600713cdf6d1.webp);
    background-size: 100% 100%;
    width: 80px;
    height: 80px;
    animation: float 3s ease-in-out infinite;
}

.login_view .circle1 {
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

.login_view .circle2 {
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

@keyframes float{
    0%,100% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(-10px);
    }
 }


.circle1 {
    display:none;
}

.circle2 {
    display:none;
}


.login_view .form {
   width:550px!important;
    height: 650px!important;
    background:rgba(145,183,172,0.5)!important;
      border: 2px solid #FFFFFF;
       overflow-y: auto; 
  
  scrollbar-width: none; 
  -ms-overflow-style: none; 
border-radius: 20px!important;
  
}
.login_view .logo {
    display:none;
}


.form-circle1 {
        display:none;
}

.form-circle2 {
        display:none;
}

.form-circle2 {
            display:none;
}

.login_view .tip {
        display:none
}

.login_view .form-item{
    width:400px!important;
    height:40px;
    margin-left:120px;
    align-items: flex-start!important;   
    background: #fff;
    border: 1px solid #13090A!important;
}

.login_view .label {
        height:40px!important;
}

.login_view svg {
        width:20px!important;
        
}

.login_view .el-input.item-input {
        height:40px!important;
}

.login_view button.el-button.login {
    width: 400px;
height: 60px;
background: var(--theme);
border-radius: 5px 5px 5px 5px;
margin-left:auto!important;
margin-right: auto!important;
    display: block!important;
}

.login_view button.el-button.face {
        width: 400px!important;
height: 60px!important;
background: var(--theme);
border-radius: 5px 5px 5px 5px!important;
    margin-left:auto !important;
    margin-right:auto !important;
    display: block!important;
}
.login_view .form {
    display: block; 
    overflow: auto; 
    position: relative; 
    
}

.login_view .form-item.userName {
    margin:40px auto;
}




.login_view button.el-button.login {
    margin-top:40px;
    
}

.login_view button.el-button.face {
    margin-top:40px!important;
    
}
.login_view .form-item{
    margin:0px auto!important;
}

.login_view .projectName {
    margin:50px auto 40px auto!important;
}
.login_view .forget-row {
    width:400px!important;
    margin-left:auto;
    margin-right:auto;
    color:#FFFFFF;
}



.login_view button.el-button.register {
    padding:0px;
}
.login_view .label {
    background:none!important;
    border:none;
    border-right:none!important;
    background: #FFFFFF;
    border-radius: 5px 0 0 5px;
}

.login_view .el-input.item-input {
    height:40px!important;
   border: none;
       border-left:none!important;
      border-radius: 0 5px 5px 0;
}

.login_view .code-info {
      border-radius: 5px 0 0 5px!important;
}
.login_view .wenzi {
    margin:40px auto 5px auto;
   width: 400px;
height: 13px;
font-family: Source Han Sans, Source Han Sans;
font-weight: 400;
font-size: 14px;
color: #9CA3AF;
line-height: 12px;
text-align: left;
font-style: normal;
text-transform: none;
}


.login_view ::before {
 display:none;
}


.login_view .form-item.roles {
 background: #FFFFFF;
border-radius: 5px 5px 5px 5px;
 width:400px!important;
 height:40px !important;
}

.login_view .form-item.roles .label{
 
border:none!important;
}

.login_view .el-select {
 border:none!important;
 margin-top:auto;
 margin-bottom:auto;
}

.login_view .el-select__selection {
  border:none!important;
 margin-top:auto!important;
 margin-bottom:auto
}
.login_view i.el-icon {
color:#0949f7;
}


.login_view .label {
    width:150px;
    color: #000000!important;
}

.login_view .form-item.roles {
margin-top:20px!important;
}

.login_view .form-item.userName {
    margin-top:20px!important;
}

.login_view .form-item.password {
    margin-top:20px!important;
}

.login_view .form-item.code {
    margin-top:20px!important;
}







.login_view button.el-button.face {

border-radius: 5px 5px 5px 5px;
}
.login_view button.el-button.login span {
font-family: Source Han Sans, Source Han Sans;
font-weight: 700;
font-size: 20px;
color: #FFFFFF;
line-height: 20px;
text-align: left;
font-style: normal;
text-transform: none;
}

.login_view button.el-button.face span{
font-family: Source Han Sans, Source Han Sans;
font-weight: 700;
font-size: 20px;
color: #FFFFFF;
line-height: 20px;
text-align: left;
font-style: normal;
text-transform: none;
}



.login_view .form-item.roles .role {
    text-align:center;
    background: none;
border-radius: 5px 5px 5px 5px;
color: #000000;

}

.login_view .form-item.roles .role.tabActive {
    background: #458C7A;
    color:#FFF;
}


.login_view .form-item.roles {
  display: flex !important; 
  flex-wrap: nowrap; 
  justify-content: flex-start; 
  box-sizing: border-box; 
  align-items:center;
    padding:0px 5px;
}


.login_view .form-item.roles .role {
   flex-grow: 1; 
  flex-shrink: 1; 
  flex-basis: 0; 
  max-width: 100%; 
  box-sizing: border-box;
  padding: 0px;
  text-align: center;
  white-space: nowrap; 
    height:30px;
    line-height:30px;
    margin-top:auto;
    margin-bottom:auto;
}
.login_view .form{
    display:flex;
}

.login_view .register-row .el-button>span {
    color:#FFF;
}

.login_view button.el-button.forget {
background: #458C7A;
border-radius: 5px 5px 5px 5px;
border: 1px solid #000000;
color:#FFF;
}

.login_view .code-info {
    width: 120px;
    background-image: linear-gradient(135deg, #98D7C2 0%, #E8C7C7 100%);
    flex-shrink: 0;
    display: flex
;
    justify-content: space-around;
    font-size: 20px;
    position: absolute;
    right: -0px!important;
    border-radius:5px!important;
    height:30px!important;
    top:5px;
    background: #458C7A;
    line-height:30px;
}
</style>