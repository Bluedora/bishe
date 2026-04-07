<template>
	<div class="login_view">
<div class="backgif">
     <div class="rightimg">
</div>
    <div class="form" style="z-index: 1;">
    <div class="logo"></div>
    <div class="projectName">{{projectName}}</div>
    <div class="tip">请登录以继续</div>
     
				<div class="form-item roles" v-if="userList.length>1">
					<div class="label">
						用户类型：
					</div>
				  <el-select v-model="loginForm.role" placeholder="请选择用户类型">
					<el-option v-for="(item,index) in userList" :label="item.roleName" :value="item.roleName"></el-option>
				  </el-select>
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



    
				<el-button class="login" v-if="loginType==1" @click="handleLogin">登录</el-button>


    <div class="forget-row">
        <div class="register-row">
                    <el-button class="register" @click="handleRegister('shangjia')">注册商家</el-button>

        </div>

    </div>
    <div class="form-circle1"></div>
    <div class="form-circle2"></div>
</div>
<div class="circle1"></div>
<div class="circle2"></div>

</div>

	</div>
</template>
<script setup>
	import {
		ref,
		getCurrentInstance,
		nextTick,
		onMounted,
		onUnmounted,
	} from "vue";
	import { useStore } from 'vuex'
	const store = useStore()
	const projectName = ref(`基于SpringBoot的个性化营养感知订餐系统的设计与实现`)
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
	//注册
    const handleRegister = (tableName) => {
    	context?.$router.push(`/${tableName}Register`)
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
				verifySlider.value.reset()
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
			context?.$toolUtil.storageSet("Token", res.data.token);
			context?.$toolUtil.storageSet("role", loginForm.value.role);
			context?.$toolUtil.storageSet("sessionTable", tableName.value);
			context?.$toolUtil.storageSet("adminName", loginForm.value.username);
            //vuex中获取用户信息并保存
			store.dispatch('user/getSession').then(res=>{
                context?.$router.push('/')
            })
		}, err => {
		})
	}
	//获取菜单
	const getMenu=()=> {
      let params = {
        page: 1,
        limit: 1,
        sort: 'id',
      }

      context?.$http({
        url: "menu/list",
        method: "get",
        params: params
      }).then(res => {
          menus.value = JSON.parse(res.data.data.list[0].menujson)
          for (let i = 0; i < menus.value.length; i++) {
            if (menus.value[i].hasBackLogin=='是') {
              userList.value.push(menus.value[i])
            }
          }
			loginForm.value.role = userList.value[0].roleName
          context?.$toolUtil.storageSet("menus", JSON.stringify(menus.value));
      })
    }
	//初始化
	const init = () => {
		getMenu();
	}
	onMounted(()=>{
		init()


	})
</script>

<style lang="scss">
	.login_view {
        background-image: url("http://clfile.zggen.cn/20250725/59adc0e66e4b424784377b3facf1024d.webp")!important;
	}
.login_view {
    background: linear-gradient( 135deg, #F2FFAE 0%, #D0DAD3 8%, #C0CCCC 100%);
    height: 100vh;
    display: flex;
   
    justify-content: center;
    position: relative;
    overflow: hidden;
    align-items:center;
}

.login_view .form {
    background: red;
   width:600px!important;
height:580px!important;
    box-shadow: none;
    padding: 0px;
 
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
    position: relative;
    overflow: hidden;
}

.login_view .projectName {
   
    font-weight: 700;
    width: 100%;
    text-align: center;
    margin-top: 20px;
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
    border: 1px solid #eee;
    padding: 0px;
    border-radius: 6px;
}

.login_view .el-input__wrapper {
    border: none;
    outline: none;
    box-shadow: none!important;
}

.login_view .label {
    background: #eaf7f3;
    color: #7ab8a3;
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
    border: none;
    display: flex;
    gap: 20px;
  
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
   width:600px!important;
    height: 611px!important;
  
    background:#FFFFFF!important;
       overflow-y: auto; /* 当home子盒子内容超出时出现垂直滚动条 */
  /* 新增 - 隐藏所有滚动条 */
  scrollbar-width: none; /* Firefox 隐藏滚动条 */
  -ms-overflow-style: none; /* IE/Edge 隐藏滚动条 */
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

.login_view .projectName {
     width: 100%;
height: 25px;
font-family: Source Han Sans, Source Han Sans!important;
font-weight: 700!important;
font-size:20px!important;
max-font-size:28px!important;
min-font-size:20px!important;
color: #000000;
line-height: 20px;
text-align: center;
font-style: normal;
text-transform: none;

}

.login_view .tip {
        display:none
}

.login_view .form-item{
    width:400px!important;
    margin-left:120px;
    align-items: flex-start!important;   
    background: #fff;
    border: 1px solid #eee!important;
}

.login_view .label {
  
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
background: #0949F7;
border-radius: 5px 5px 5px 5px;
margin-left:auto!important;
margin-right: auto!important;
    display: block!important;
}

.login_view button.el-button.face {
        width: 400px!important;
height: 60px!important;
background: #0949F7;
border-radius: 5px 5px 5px 5px!important;
    margin-left:auto !important;
    margin-right:auto !important;
    display: block!important;
}
.login_view .form {
 
    overflow: auto; /* 创建新的 BFC */
    position: relative; /* 保留定位 */
    /* 其他原有属性保持不变 */
}

.login_view .form-item.userName {
    margin:40px auto;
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
    border-radius:0px!important;
    height:40px!important;
}
.login_view button.el-button.login {
    margin-top:10px;
    
}

.login_view button.el-button.face {
    margin-top:20px!important;
    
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
    margin-right:auto
}



.login_view button.el-button.register {
    padding:0px;
}
.login_view .label {
    background:none!important;
    border: 1px solid #9CA3AF;
    border-right:none!important;
    background: #FFFFFF;
    border-radius: 5px 0 0 5px;
}

.login_view .el-input.item-input {
    height:40px!important;
   border: 1px solid #9CA3AF;
 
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
border: 1px solid #9CA3AF!important;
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

.login_view .backgif {
   /* 增大容器尺寸（按比例） */
  width: 1400px !important;  /* 原1250 → 增加30px */
  height: 753px !important;   /* 原612 → 增加15px，保持比例 */
  
  /* 核心背景设置 */
  /* background: 
    url('http://clfile.zggen.cn/20250829/556d38cafed942bbb30978f3eaef60c3.png') 
    center / contain 
    no-repeat !important;
  padding: 10px; */
    background:#FFF!important;
  
  border-radius: 30px;
  margin: 160px auto;
  box-sizing: border-box; /* 确保 padding 不影响整体尺寸 */
}
.login_view .label {
 
    color: #000000!important;
}

.login_view .form-item.roles {

}

.login_view .form-item.userName {

}

.login_view .form-item.password {

}

.login_view .form-item.code {

}





.login_view button.el-button.login {
background: linear-gradient( 136deg, #F2FFAE 0%, #C2CBCA 100%)!important;
border-radius: 10px 10px 10px 10px;

}

.login_view button.el-button.face {
background: linear-gradient( 136deg, #F2FFAE 0%, #C2CBCA 100%)!important;
border-radius: 10px 10px 10px 10px;
}
.login_view button.el-button.login span {
font-family: Source Han Sans, Source Han Sans;
font-weight: 700;
font-size: 20px;
color: #000000;
line-height: 20px;
text-align: left;
font-style: normal;
text-transform: none;
}

.login_view button.el-button.face span{
font-family: Source Han Sans, Source Han Sans;
font-weight: 700;
font-size: 20px;
color: #000000;
line-height: 20px;
text-align: left;
font-style: normal;
text-transform: none;
}
.login_view .form-item.roles {
    background: #FFFFFF;
    border-radius: 5px 5px 5px 5px;
    border: none!important;
    width: 400px !important;
    height: 40px !important;
  justify-content: flex-start;  /* 让元素靠左排列 */
 gap:1px;
}
.login_view .el-select__wrapper {
   
    font-size: 14px;
    gap: 6px;
    line-height: 40px;
    min-height: 40px;
    border:1px solid #E7EAE9;
}
.login_view .form-item.userName {
   background: #FFFFFF;
    border-radius: 5px 5px 5px 5px;
    border: 1px solid #9CA3AF !important;
    width: 400px !important;
    height: 40px !important;
 
  justify-content: flex-start;  /* 让元素靠左排列 */

 gap:5px;
    border: none!important;
}

.login_view .form-item.password {
   background: #FFFFFF;
    border-radius: 5px 5px 5px 5px;
    border: 1px solid #9CA3AF !important;
    width: 400px !important;
    height: 40px !important;

  justify-content: flex-start;  /* 让元素靠左排列 */

 gap:5px;
    border: none!important;
}

.login_view .form-item.code {
   background: #FFFFFF;
    border-radius: 5px 5px 5px 5px;
    border: 1px solid #9CA3AF !important;
    width: 400px !important;
    height: 40px !important;
  
  justify-content: flex-start;  /* 让元素靠左排列 */

 gap:5px;
    border: none!important;
    margin-bottom:30px;
}
.login_view .label {
 border:0px!important;
 width:100%!important;
 height:20px!important;
}
.login_view .el-select {
    border: none !important;
  
}

.login_view .el-input.item-input {
    height: 40px !important;
    border: 2px solid #E7EAE9;
    border-radius:5px;
    padding-left:12px;
    padding-right:12px;
}
.login_view .code-info {
    width: 120px;
    background: linear-gradient( 136deg, #F2FFAE 0%, #C2CBCA 100%);
    flex-shrink: 0;
    display: flex
;
    justify-content: space-around;
    font-size: 20px;
    position: absolute;
    top:0px;
    right: -0px !important;
    border-radius: 10px 10px 0px 0px!important;
    height: 40px !important;
    line-height:40px;
}

.login_view button.el-button.forget span {
 color:#237855;
}
/* 修改右侧背景 */
.login_view .rightimg {
    width:550px;
    height:673px;
    border-radius:20px;
    background:url(http://clfile.zggen.cn/20250905/e13654edfb0c408e94a59ffc9e43dce0.png) no-repeat;
    background-size:cover;
   
}
.login_view .backgif{
    background:#FFF!important;
    display:flex;
    align-items:center;
   justify-content: space-between;
 padding:0px 80px 0px 50px!important;
}
/* nb20 */
.login_view  .form-item{
border-radius: 10px 10px 0px 0px!important;
margin-bottom:30px!important;
background: #F7F7F7!important;
padding:0px 10px;
}

.login_view  .label {
    width:40%!important;
    text-align:center;
    line-height:30px;
    background: #FFFFFF!important;
border-radius: 90px 90px 90px 90px;
    height:30px!important;
    margin:auto 0px;
}

.login_view .el-select__wrapper{
    background:none!important;
    border:none;
    box-shadow:none;
}

.login_view .el-select__suffix {
    display:none;
}

.login_view .el-input.item-input {
 background:none!important;
    border:none;
    box-shadow:none;
}

.login_view .el-input__wrapper {
   background:none!important;
    padding-left:0px;
}

</style>