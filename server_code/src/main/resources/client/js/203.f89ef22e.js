"use strict";
(self["webpackChunkvue3_nf0"] = self["webpackChunkvue3_nf0"] || []).push([[203],{

/***/ 2203:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": function() { return /* binding */ login; }
});

// EXTERNAL MODULE: ../../../../../../../node_modules_front/3/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var runtime_core_esm_bundler = __webpack_require__(8962);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/3/node_modules/@vue/shared/dist/shared.esm-bundler.js
var shared_esm_bundler = __webpack_require__(3450);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/3/node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
var runtime_dom_esm_bundler = __webpack_require__(3623);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/3/node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var reactivity_esm_bundler = __webpack_require__(5155);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/3/node_modules/vuex/dist/vuex.esm-bundler.js + 5 modules
var vuex_esm_bundler = __webpack_require__(3644);
// EXTERNAL MODULE: ./src/utils/menu.js
var menu = __webpack_require__(9674);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/3/node_modules/axios/lib/axios.js + 40 modules
var axios = __webpack_require__(5153);
;// CONCATENATED MODULE: ../../../../../../../node_modules_front/3/node_modules/thread-loader/dist/cjs.js!../../../../../../../node_modules_front/3/node_modules/babel-loader/lib/index.js??clonedRuleSet-40.use[1]!../../../../../../../node_modules_front/3/node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./src/components/img.vue?vue&type=script&setup=true&lang=js

const _hoisted_1 = {
  class: "box"
};
const _hoisted_2 = ["width", "height"];
const _hoisted_3 = ["width", "height"];
const _hoisted_4 = {
  style: {
    "display": "flex",
    "justify-content": "flex-end"
  }
};


/* harmony default export */ var imgvue_type_script_setup_true_lang_js = ({
  __name: 'img',
  emits: ['imgChange'],
  setup(__props, {
    expose: __expose,
    emit: __emit
  }) {
    const context = (0,runtime_core_esm_bundler/* getCurrentInstance */.FN)()?.appContext.config.globalProperties;
    const visible = (0,reactivity_esm_bundler/* ref */.iH)(false); //弹窗
    const loading = (0,reactivity_esm_bundler/* ref */.iH)(false); //上传按钮加载
    const os = (0,reactivity_esm_bundler/* ref */.iH)(false); //控制摄像头开关
    const thisVideo = (0,reactivity_esm_bundler/* ref */.iH)(null);
    const thisContext = (0,reactivity_esm_bundler/* ref */.iH)(null);
    const thisCancas = (0,reactivity_esm_bundler/* ref */.iH)(null);
    const videoWidth = (0,reactivity_esm_bundler/* ref */.iH)(500);
    const videoHeight = (0,reactivity_esm_bundler/* ref */.iH)(400);
    const postOptions = (0,reactivity_esm_bundler/* ref */.iH)([]);
    const CertCtl = (0,reactivity_esm_bundler/* ref */.iH)('');
    const imgSrc = (0,reactivity_esm_bundler/* ref */.iH)('');
    const emit = __emit;
    const getActionUrl = (0,runtime_core_esm_bundler/* computed */.Fl)(() => {
      return context?.$config.name + '/file/upload';
    });
    const uploadSuccess = e => {
      visible.value = false;
      emit('imgChange', e.file);
    };
    // 调用摄像头权限
    const getCompetence = () => {
      //必须在model中render后才可获取到dom节点,直接获取无法获取到model中的dom节点
      (0,runtime_core_esm_bundler/* nextTick */.Y3)(() => {
        os.value = false; //切换成关闭摄像头
        thisCancas.value = document.getElementById('canvasCamera');
        thisContext.value = document.getElementById('canvasCamera').getContext('2d');
        thisVideo.value = document.getElementById('videoCamera');
        // 旧版本浏览器可能根本不支持mediaDevices，我们首先设置一个空对象
        if (navigator.mediaDevices === undefined) {
          navigator.menavigatordiaDevices = {};
        }
        // 一些浏览器实现了部分mediaDevices，我们不能只分配一个对象
        // 使用getUserMedia，因为它会覆盖现有的属性。
        // 这里，如果缺少getUserMedia属性，就添加它。
        if (navigator.mediaDevices.getUserMedia === undefined) {
          navigator.mediaDevices.getUserMedia = function (constraints) {
            // 首先获取现存的getUserMedia(如果存在)
            let getUserMedia = navigator.webkitGetUserMedia || navigator.mozGetUserMedia || navigator.getUserMedia;
            // 有些浏览器不支持，会返回错误信息
            // 保持接口一致
            if (!getUserMedia) {
              return Promise.reject(new Error('getUserMedia is not implemented in this browser'));
            }
            // 否则，使用Promise将调用包装到旧的navigator.getUserMedia
            return new Promise(function (resolve, reject) {
              getUserMedia.call(navigator, constraints, resolve, reject);
            });
          };
        }
        const constraints = {
          audio: false,
          video: {
            width: videoWidth.value,
            height: videoHeight.value,
            transform: 'scaleX(-1)'
          }
        };
        navigator.mediaDevices.getUserMedia(constraints).then(function (stream) {
          // 旧的浏览器可能没有srcObject
          if ('srcObject' in thisVideo.value) {
            thisVideo.value.srcObject = stream;
          } else {
            // 避免在新的浏览器中使用它，因为它正在被弃用。
            thisVideo.value.src = window.URL.createObjectURL(stream);
          }
          thisVideo.value.onloadedmetadata = function (e) {
            thisVideo.value.play();
          };
        }).catch(err => {
          context?.$toolUtil.notify('警告', '没有开启摄像头权限或浏览器版本不兼容.', 'warning');
        });
      });
    };
    /*调用摄像头拍照开始*/
    const onTake = () => {
      visible.value = true;
      getCompetence();
    };

    //声明父级调用
    __expose({
      onTake
    });
    const base64toFile = (dataurl, filename = 'file') => {
      let arr = dataurl.split(',');
      let mime = arr[0].match(/:(.*?);/)[1];
      let suffix = mime.split('/')[1];
      let bstr = atob(arr[1]);
      let n = bstr.length;
      let u8arr = new Uint8Array(n);
      while (n--) {
        u8arr[n] = bstr.charCodeAt(n);
      }
      let file = new File([u8arr], `${filename}.${suffix}`, {
        type: mime
      });
      return file;
    };
    const uploadImg = () => {
      let param = new FormData();
      param.append('file', base64toFile(imgSrc.value));
      axios/* default.post */.Z.post(getActionUrl.value, param, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      }).then(res => {
        emit('imgChange', res.data.file);
      });
    };
    const onCancel = () => {
      if (!imgSrc.value) {
        return context.$message.error('请先选择人脸图片');
      }
      uploadImg();
      visible.value = false;
      /* this.resetCanvas();*/
      stopNavigator();
    };
    const drawImage = () => {
      // 点击，canvas画图
      thisContext.value.drawImage(thisVideo.value, 0, 0, videoWidth.value, videoHeight.value);
      // 获取图片base64链接
      imgSrc.value = thisCancas.value.toDataURL('image/png');
      /*const imgSrc=this.imgSrc;*/
    };
    //清空画布
    const clearCanvas = id => {
      let c = document.getElementById(id);
      let cxt = c.getContext("2d");
      cxt.clearRect(0, 0, c.width, c.height);
    };
    //重置画布
    const resetCanvas = () => {
      imgSrc.value = "";
      clearCanvas('canvasCamera');
    };
    //关闭摄像头
    const stopNavigator = () => {
      if (thisVideo.value && thisVideo.value !== null) {
        thisVideo.value.srcObject.getTracks()[0].stop();
        os.value = true; //切换成打开摄像头
      }
    };

    return (_ctx, _cache) => {
      const _component_el_button = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-button");
      const _component_el_upload = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-upload");
      const _component_el_dialog = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-dialog");
      return (0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_dialog, {
        title: "拍照上传",
        modelValue: visible.value,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => visible.value = $event),
        width: "1065px"
      }, {
        footer: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_4, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_upload, {
          action: getActionUrl.value,
          "on-success": uploadSuccess,
          "show-file-list": false,
          accept: ".jpg,.png,.jpge",
          style: {
            "margin-right": "10px"
          }
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
            size: "small"
          }, {
            default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[1] || (_cache[1] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)(" 上传图片 ", -1)])),
            _: 1,
            __: [1]
          })]),
          _: 1
        }, 8, ["action"]), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
          onClick: drawImage,
          size: "small"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[2] || (_cache[2] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)(" 拍照 ", -1)])),
          _: 1,
          __: [2]
        }), os.value ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_button, {
          key: 0,
          onClick: getCompetence,
          size: "small"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[3] || (_cache[3] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)(" 打开摄像头 ", -1)])),
          _: 1,
          __: [3]
        })) : ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_button, {
          key: 1,
          onClick: stopNavigator,
          size: "small"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[4] || (_cache[4] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)(" 关闭摄像头 ", -1)])),
          _: 1,
          __: [4]
        })), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
          onClick: resetCanvas,
          size: "small"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[5] || (_cache[5] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)(" 重置 ", -1)])),
          _: 1,
          __: [5]
        }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
          onClick: onCancel,
          size: "small"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[6] || (_cache[6] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)(" 完成 ", -1)])),
          _: 1,
          __: [6]
        })])]),
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_1, [(0,runtime_core_esm_bundler/* createElementVNode */._)("video", {
          id: "videoCamera",
          class: "canvas",
          width: videoWidth.value,
          height: videoHeight.value,
          autoPlay: ""
        }, null, 8, _hoisted_2), (0,runtime_core_esm_bundler/* createElementVNode */._)("canvas", {
          id: "canvasCamera",
          class: "canvas",
          width: videoWidth.value,
          height: videoHeight.value
        }, null, 8, _hoisted_3)])]),
        _: 1
      }, 8, ["modelValue"]);
    };
  }
});
;// CONCATENATED MODULE: ./src/components/img.vue?vue&type=script&setup=true&lang=js
 
;// CONCATENATED MODULE: ../../../../../../../node_modules_front/3/node_modules/mini-css-extract-plugin/dist/loader.js??clonedRuleSet-22.use[0]!../../../../../../../node_modules_front/3/node_modules/css-loader/dist/cjs.js??clonedRuleSet-22.use[1]!../../../../../../../node_modules_front/3/node_modules/vue-loader/dist/stylePostLoader.js!../../../../../../../node_modules_front/3/node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-22.use[2]!../../../../../../../node_modules_front/3/node_modules/sass-loader/dist/cjs.js??clonedRuleSet-22.use[3]!../../../../../../../node_modules_front/3/node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./src/components/img.vue?vue&type=style&index=0&id=1013dedc&rel=stylesheet%2Fscss&lang=scss&scoped=true
// extracted by mini-css-extract-plugin

;// CONCATENATED MODULE: ./src/components/img.vue?vue&type=style&index=0&id=1013dedc&rel=stylesheet%2Fscss&lang=scss&scoped=true

// EXTERNAL MODULE: ../../../../../../../node_modules_front/3/node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(5745);
;// CONCATENATED MODULE: ./src/components/img.vue



;


const __exports__ = /*#__PURE__*/(0,exportHelper/* default */.Z)(imgvue_type_script_setup_true_lang_js, [['__scopeId',"data-v-1013dedc"]])

/* harmony default export */ var img = (__exports__);
;// CONCATENATED MODULE: ../../../../../../../node_modules_front/3/node_modules/thread-loader/dist/cjs.js!../../../../../../../node_modules_front/3/node_modules/babel-loader/lib/index.js??clonedRuleSet-40.use[1]!../../../../../../../node_modules_front/3/node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./src/views/pages/login.vue?vue&type=script&setup=true&lang=js

const loginvue_type_script_setup_true_lang_js_hoisted_1 = {
  class: "login_view"
};
const loginvue_type_script_setup_true_lang_js_hoisted_2 = {
  class: "form",
  style: {
    "z-index": "1"
  }
};
const loginvue_type_script_setup_true_lang_js_hoisted_3 = {
  class: "projectName"
};
const loginvue_type_script_setup_true_lang_js_hoisted_4 = {
  key: 0,
  class: "form-item roles"
};
const _hoisted_5 = ["onClick"];
const _hoisted_6 = {
  key: 1,
  class: "form-item userName"
};
const _hoisted_7 = {
  key: 2,
  class: "form-item password"
};
const _hoisted_8 = {
  class: "forget-row"
};
const _hoisted_9 = {
  class: "register-row"
};




//面容ID登录

/* harmony default export */ var loginvue_type_script_setup_true_lang_js = ({
  __name: 'login',
  setup(__props) {
    const store = (0,vuex_esm_bundler/* useStore */.oR)();
    const projectName = (0,reactivity_esm_bundler/* ref */.iH)(`基于SpringBoot的个性化营养感知订餐系统的设计与实现`);
    const userList = (0,reactivity_esm_bundler/* ref */.iH)([]);
    const menus = (0,reactivity_esm_bundler/* ref */.iH)([]);
    const loginForm = (0,reactivity_esm_bundler/* ref */.iH)({
      role: '',
      username: '',
      password: ''
    });
    const tableName = (0,reactivity_esm_bundler/* ref */.iH)('');
    const loginType = (0,reactivity_esm_bundler/* ref */.iH)(1);
    const context = (0,runtime_core_esm_bundler/* getCurrentInstance */.FN)()?.appContext.config.globalProperties;
    const faceImg = (0,reactivity_esm_bundler/* ref */.iH)(null);
    const handleFaceLogin = () => {
      if (userList.value.length > 1) {
        if (!loginForm.value.role) {
          context?.$toolUtil.message('请选择角色', 'error');
          return;
        }
        for (let i = 0; i < menus.value.length; i++) {
          if (menus.value[i].roleName == loginForm.value.role) {
            tableName.value = menus.value[i].pathName || menus.value[i].tableName;
          }
        }
      } else {
        tableName.value = userList.value[0].pathName || userList.value[0].tableName;
        loginForm.value.role = userList.value[0].roleName;
      }
      (0,runtime_core_esm_bundler/* nextTick */.Y3)(() => {
        faceImg.value.onTake();
      });
    };
    const imgChange = e => {
      const loading = ElLoading.service({
        lock: true,
        text: 'Loading',
        background: 'rgba(0, 0, 0, 0.7)'
      });
      context?.$http({
        url: `${tableName.value}/faceLogin?face=${e}`,
        method: 'post'
      }).then(res => {
        if (loading) loading.close();
        context?.$toolUtil.storageSet("frontToken", res.data.token);
        context?.$toolUtil.storageSet("frontRole", loginForm.value.role);
        context?.$toolUtil.storageSet("frontSessionTable", tableName.value);
        store.dispatch('user/getSession');
        let path = context?.$toolUtil.storageGet('toPath');
        if (path) {
          context?.$router.replace(path);
          return;
        }
        context?.$router.replace(`/index/${tableName.value}Center`);
      }, err => {
        if (loading) loading.close();
        context?.$toolUtil.message(data.msg, 'error');
      });
    };
    //注册
    const handleRegister = tableName => {
      context?.$router.push(`/${tableName}Register`);
    };
    //登录用户tab切换
    const tabClick = role => {
      loginForm.value.role = role;
    };
    const handleLogin = () => {
      if (!loginForm.value.username) {
        context?.$toolUtil.message('请输入用户名', 'error');
        return;
      }
      if (!loginForm.value.password) {
        context?.$toolUtil.message('请输入密码', 'error');
        return;
      }
      if (userList.value.length > 1) {
        if (!loginForm.value.role) {
          context?.$toolUtil.message('请选择角色', 'error');
          verifySlider.reset();
          return;
        }
        for (let i = 0; i < menus.value.length; i++) {
          if (menus.value[i].roleName == loginForm.value.role) {
            tableName.value = menus.value[i].pathName || menus.value[i].tableName;
          }
        }
      } else {
        tableName.value = userList.value[0].pathName || userList.value[0].tableName;
        loginForm.value.role = userList.value[0].roleName;
      }
      login();
    };
    const login = () => {
      context?.$http({
        url: `${tableName.value}/login?username=${loginForm.value.username}&password=${loginForm.value.password}`,
        method: 'post'
      }).then(res => {
        context?.$toolUtil.storageSet("frontToken", res.data.token);
        context?.$toolUtil.storageSet("frontRole", loginForm.value.role);
        context?.$toolUtil.storageSet("frontSessionTable", tableName.value);
        store.dispatch('user/getSession');
        let path = context?.$toolUtil.storageGet('toPath');
        if (path && path != '/login') {
          context?.$router.replace(path);
          context?.$toolUtil.storageRemove('toPath');
          return;
        }
        context?.$router.replace(`/index/${tableName.value}Center`);
      }, err => {});
    };
    //忘记密码
    const handleForget = () => {
      context?.$router.push({
        name: 'forget'
      });
    };
    //获取菜单
    const getMenu = async () => {
      let arr = menu/* default.list */.Z.list();
      if (!arr) {
        let res = await context?.$http.get("menu/list");
        context?.$toolUtil.storageSet("menus", res.data.data.list[0].menujson);
        arr = JSON.parse(res.data.data.list[0].menujson);
      }
      menus.value = arr;
      for (let i = 0; i < menus.value.length; i++) {
        if (menus.value[i].hasFrontLogin == '是') {
          userList.value.push(menus.value[i]);
        }
      }
    };
    //初始化
    const init = async () => {
      await getMenu();
      loginForm.value.role = userList.value[0].roleName;
    };
    (0,runtime_core_esm_bundler/* onMounted */.bv)(() => {
      init();
    });
    return (_ctx, _cache) => {
      const _component_el_input = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-input");
      const _component_el_button = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-button");
      return (0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)(runtime_core_esm_bundler/* Fragment */.HY, null, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", loginvue_type_script_setup_true_lang_js_hoisted_1, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", loginvue_type_script_setup_true_lang_js_hoisted_2, [_cache[11] || (_cache[11] = (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "logo"
      }, null, -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", loginvue_type_script_setup_true_lang_js_hoisted_3, (0,shared_esm_bundler/* toDisplayString */.zw)(projectName.value), 1), _cache[12] || (_cache[12] = (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "tip"
      }, "请登录以继续", -1)), userList.value.length > 1 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", loginvue_type_script_setup_true_lang_js_hoisted_4, [((0,runtime_core_esm_bundler/* openBlock */.wg)(true), (0,runtime_core_esm_bundler/* createElementBlock */.iD)(runtime_core_esm_bundler/* Fragment */.HY, null, (0,runtime_core_esm_bundler/* renderList */.Ko)(userList.value, (item, index) => {
        return (0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", {
          class: (0,shared_esm_bundler/* normalizeClass */.C_)(["role", loginForm.value.role == item.roleName ? 'tabActive' : '']),
          style: (0,shared_esm_bundler/* normalizeStyle */.j5)({
            'width': 'calc(100% / ' + userList.value.length + ')'
          }),
          key: index,
          onClick: $event => tabClick(item.roleName)
        }, (0,shared_esm_bundler/* toDisplayString */.zw)(item.roleName), 15, _hoisted_5);
      }), 128))])) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), loginType.value == 1 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_6, [_cache[5] || (_cache[5] = (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "label"
      }, " 账号： ", -1)), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_input, {
        class: "item-input",
        modelValue: loginForm.value.username,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => loginForm.value.username = $event),
        placeholder: "请输入账号",
        name: "username"
      }, null, 8, ["modelValue"])])) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), loginType.value == 1 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_7, [_cache[6] || (_cache[6] = (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "label"
      }, " 密码： ", -1)), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_input, {
        class: "item-input",
        modelValue: loginForm.value.password,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => loginForm.value.password = $event),
        type: "password",
        "show-password": "",
        placeholder: "请输入密码",
        onKeydown: (0,runtime_dom_esm_bundler/* withKeys */.D2)(handleLogin, ["enter", "native"])
      }, null, 8, ["modelValue"])])) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_8, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_9, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
        class: "register",
        onClick: _cache[2] || (_cache[2] = $event => handleRegister('yonghu'))
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[7] || (_cache[7] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("注册用户", -1)])),
        _: 1,
        __: [7]
      })]), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
        class: "forget",
        onClick: handleForget
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[8] || (_cache[8] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("忘记密码", -1)])),
        _: 1,
        __: [8]
      })]), loginType.value == 1 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_button, {
        key: 3,
        class: "login",
        onClick: handleLogin
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[9] || (_cache[9] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("登录", -1)])),
        _: 1,
        __: [9]
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), loginType.value == 2 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_button, {
        key: 4,
        class: "login",
        onClick: handleFaceLogin
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[10] || (_cache[10] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("面容认证", -1)])),
        _: 1,
        __: [10]
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), loginType.value == 1 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", {
        key: 5,
        onClick: _cache[3] || (_cache[3] = $event => loginType.value = 2),
        class: "face"
      }, "面容ID登录")) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), loginType.value == 2 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", {
        key: 6,
        onClick: _cache[4] || (_cache[4] = $event => loginType.value = 1),
        class: "face"
      }, "账号密码登录")) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), _cache[13] || (_cache[13] = (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "form-circle1"
      }, null, -1)), _cache[14] || (_cache[14] = (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "form-circle2"
      }, null, -1))]), _cache[15] || (_cache[15] = (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "circle1"
      }, null, -1)), _cache[16] || (_cache[16] = (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "circle2"
      }, null, -1))]), (0,runtime_core_esm_bundler/* createVNode */.Wm)((0,reactivity_esm_bundler/* unref */.SU)(img), {
        ref_key: "faceImg",
        ref: faceImg,
        onImgChange: imgChange
      }, null, 512)], 64);
    };
  }
});
;// CONCATENATED MODULE: ./src/views/pages/login.vue?vue&type=script&setup=true&lang=js
 
;// CONCATENATED MODULE: ../../../../../../../node_modules_front/3/node_modules/mini-css-extract-plugin/dist/loader.js??clonedRuleSet-22.use[0]!../../../../../../../node_modules_front/3/node_modules/css-loader/dist/cjs.js??clonedRuleSet-22.use[1]!../../../../../../../node_modules_front/3/node_modules/vue-loader/dist/stylePostLoader.js!../../../../../../../node_modules_front/3/node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-22.use[2]!../../../../../../../node_modules_front/3/node_modules/sass-loader/dist/cjs.js??clonedRuleSet-22.use[3]!../../../../../../../node_modules_front/3/node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./src/views/pages/login.vue?vue&type=style&index=0&id=70159a11&lang=scss
// extracted by mini-css-extract-plugin

;// CONCATENATED MODULE: ./src/views/pages/login.vue?vue&type=style&index=0&id=70159a11&lang=scss

;// CONCATENATED MODULE: ./src/views/pages/login.vue



;

const login_exports_ = loginvue_type_script_setup_true_lang_js;

/* harmony default export */ var login = (login_exports_);

/***/ })

}]);
//# sourceMappingURL=203.f89ef22e.js.map