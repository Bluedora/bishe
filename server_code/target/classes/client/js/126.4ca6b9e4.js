"use strict";
(self["webpackChunkvue3_nf0"] = self["webpackChunkvue3_nf0"] || []).push([[126],{

/***/ 5126:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": function() { return /* binding */ list; }
});

// EXTERNAL MODULE: ../../../../../../../node_modules_front/1/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var runtime_core_esm_bundler = __webpack_require__(4818);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/1/node_modules/@vue/shared/dist/shared.esm-bundler.js
var shared_esm_bundler = __webpack_require__(5406);
// EXTERNAL MODULE: ./src/assets/avatar.png
var avatar = __webpack_require__(8308);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/1/node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var reactivity_esm_bundler = __webpack_require__(3870);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/1/node_modules/vue-router/dist/vue-router.esm-bundler.js
var vue_router_esm_bundler = __webpack_require__(1503);
;// CONCATENATED MODULE: ../../../../../../../node_modules_front/1/node_modules/thread-loader/dist/cjs.js!../../../../../../../node_modules_front/1/node_modules/babel-loader/lib/index.js??clonedRuleSet-40.use[1]!../../../../../../../node_modules_front/1/node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./src/views/pages/messages/list.vue?vue&type=script&setup=true&lang=js


const _hoisted_1 = {
  class: "message_view"
};
const _hoisted_2 = {
  key: 0,
  class: "back_view"
};
const _hoisted_3 = {
  class: "messages_list"
};
const _hoisted_4 = {
  class: "add_view"
};
const _hoisted_5 = ["onMouseenter"];
const _hoisted_6 = {
  class: "messages_user"
};
const _hoisted_7 = ["src"];
const _hoisted_8 = {
  key: 1,
  class: "messages_user_avatar",
  src: avatar,
  alt: ""
};
const _hoisted_9 = {
  class: "messages_user_name"
};
const _hoisted_10 = ["innerHTML"];
const _hoisted_11 = {
  key: 0,
  class: "messages_reply_view"
};
const _hoisted_12 = ["innerHTML"];
const _hoisted_13 = {
  class: "messages_del_view"
};
const _hoisted_14 = ["onClick"];
const _hoisted_15 = {
  class: "formModel_btn_box"
};


const tableName = 'messages';
const formName = '留言板';
/* harmony default export */ var listvue_type_script_setup_true_lang_js = ({
  __name: 'list',
  setup(__props) {
    const context = (0,runtime_core_esm_bundler/* getCurrentInstance */.FN)()?.appContext.config.globalProperties;
    //基础信息
    const router = (0,vue_router_esm_bundler/* useRouter */.tv)();
    const route = (0,vue_router_esm_bundler/* useRoute */.yj)();
    //基础信息
    //权限验证
    const btnAuth = (e, a) => {
      return context?.$toolUtil.isAuth(e, a);
    };
    const list = (0,reactivity_esm_bundler/* ref */.iH)([]);
    const listLoading = (0,reactivity_esm_bundler/* ref */.iH)(false);
    const listQuery = (0,reactivity_esm_bundler/* ref */.iH)({
      page: 1,
      limit: 20,
      sort: 'addtime',
      order: 'desc'
    });
    const searchQuery = (0,reactivity_esm_bundler/* ref */.iH)({});
    const total = (0,reactivity_esm_bundler/* ref */.iH)(0);
    const userid = (0,reactivity_esm_bundler/* ref */.iH)(0);
    const searchClick = () => {
      listQuery.value.page = 1;
      getList();
    };
    const getList = () => {
      listLoading.value = true;
      let params = JSON.parse(JSON.stringify(listQuery.value));
      context?.$http({
        url: `messages/list`,
        method: 'get',
        params: params
      }).then(res => {
        listLoading.value = false;
        list.value = res.data.data.list;
        total.value = res.data.data.total;
      });
    };
    //分页
    const layouts = (0,reactivity_esm_bundler/* ref */.iH)(["total", "prev", "pager", "next", "sizes"]);
    const sizeChange = size => {
      listQuery.value.limit = size;
      getList();
    };
    const currentChange = page => {
      listQuery.value.page = page;
      getList();
    };
    //分页
    //判断是否从个人中心跳转
    const centerType = (0,reactivity_esm_bundler/* ref */.iH)(false);
    //返回
    const backClick = () => {
      router.push(`/index/${context?.$toolUtil.storageGet('frontSessionTable')}Center`);
    };
    const form = (0,reactivity_esm_bundler/* ref */.iH)({
      content: '',
      userid: '',
      username: '',
      avatarurl: ''
    });
    const formVisible = (0,reactivity_esm_bundler/* ref */.iH)(false);
    const resetForm = () => {
      form.value = {
        content: '',
        userid: context?.$toolUtil.storageGet('userid'),
        username: context?.$toolUtil.storageGet('frontName'),
        avatarurl: context?.$toolUtil.storageGet('headportrait') ? context?.$toolUtil.storageGet('headportrait') : ''
      };
    };
    //发表
    const addClick = () => {
      resetForm();
      formVisible.value = true;
    };
    //富文本回调
    const contentChange = e => {
      form.value.content = e;
    };
    const save = () => {
      if (form.value.content == '') {
        context?.$toolUtil.message('请输入内容', 'error');
        return false;
      }
      context?.$http({
        url: 'messages/add',
        method: 'post',
        data: form.value
      }).then(res => {
        context?.$toolUtil.message(`发表成功`, 'success', () => {
          getList();
          formVisible.value = false;
        });
      });
    };
    //删除
    const delClick = (id = null) => {
      if (id) {
        ElMessageBox.confirm(`是否删除选中留言`, '提示', {
          confirmButtonText: '是',
          cancelButtonText: '否',
          type: 'warning'
        }).then(() => {
          context?.$http({
            url: `messages/delete`,
            method: 'post',
            data: [id]
          }).then(res => {
            context?.$toolUtil.message('删除成功', 'success', () => {
              getList();
            });
          });
        }).catch(_ => {});
      }
    };
    //控制删除显示
    const messageShowIndex = (0,reactivity_esm_bundler/* ref */.iH)(-1);
    const messageEnter = e => {
      messageShowIndex.value = e;
    };
    const meeageLeave = () => {
      messageShowIndex.value = -1;
    };
    const init = () => {
      if (route.query.centerType) {
        centerType.value = true;
      }
      userid.value = context?.$toolUtil.storageGet('userid');
      getList();
    };
    init();
    return (_ctx, _cache) => {
      const _component_el_button = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-button");
      const _component_el_divider = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-divider");
      const _component_el_pagination = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-pagination");
      const _component_editor = (0,runtime_core_esm_bundler/* resolveComponent */.up)("editor");
      const _component_el_form_item = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-form-item");
      const _component_el_col = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-col");
      const _component_el_row = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-row");
      const _component_el_form = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-form");
      const _component_el_dialog = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-dialog");
      return (0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_1, [centerType.value ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_2, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
        class: "back_btn",
        onClick: backClick
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[4] || (_cache[4] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("返回", -1)])),
        _: 1,
        __: [4]
      })])) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "section_title"
      }, [(0,runtime_core_esm_bundler/* createElementVNode */._)("span", null, (0,shared_esm_bundler/* toDisplayString */.zw)(formName))]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_3, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_4, [btnAuth('messages', '新增') ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_button, {
        key: 0,
        class: "add_btn",
        onClick: addClick
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[5] || (_cache[5] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("发表", -1)])),
        _: 1,
        __: [5]
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true)]), ((0,runtime_core_esm_bundler/* openBlock */.wg)(true), (0,runtime_core_esm_bundler/* createElementBlock */.iD)(runtime_core_esm_bundler/* Fragment */.HY, null, (0,runtime_core_esm_bundler/* renderList */.Ko)(list.value, (item, index) => {
        return (0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", {
          class: "messages",
          key: index,
          onMouseenter: $event => messageEnter(index),
          onMouseleave: _cache[0] || (_cache[0] = (...args) => _ctx.messageLeave && _ctx.messageLeave(...args))
        }, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_6, [item.avatarurl ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("img", {
          key: 0,
          class: "messages_user_avatar",
          src: _ctx.$config.url + item.avatarurl.split(',')[0],
          alt: ""
        }, null, 8, _hoisted_7)) : ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("img", _hoisted_8)), (0,runtime_core_esm_bundler/* createElementVNode */._)("span", _hoisted_9, "用户：" + (0,shared_esm_bundler/* toDisplayString */.zw)(item.username), 1)]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
          class: "messages_content",
          innerHTML: item.content
        }, null, 8, _hoisted_10), item.reply ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_11, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_divider, {
          "content-position": "center"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[6] || (_cache[6] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("回复", -1)])),
          _: 1,
          __: [6]
        }), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
          class: "meaages_reply",
          innerHTML: item.reply
        }, null, 8, _hoisted_12)])) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_13, [messageShowIndex.value == index && item.userid == userid.value ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", {
          key: 0,
          class: "messages_del",
          onClick: $event => delClick(item.id)
        }, "删除", 8, _hoisted_14)) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true)]), index != list.value.length - 1 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_divider, {
          key: 1
        })) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true)], 40, _hoisted_5);
      }), 128))]), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_pagination, {
        background: "",
        layout: layouts.value.join(','),
        total: total.value,
        "page-size": listQuery.value.limit,
        "current-page": listQuery.value.page,
        "onUpdate:currentPage": _cache[1] || (_cache[1] = $event => listQuery.value.page = $event),
        "prev-text": "<<",
        "next-text": ">>",
        "hide-on-single-page": false,
        onSizeChange: sizeChange,
        onCurrentChange: currentChange
      }, null, 8, ["layout", "total", "page-size", "current-page"]), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_dialog, {
        modelValue: formVisible.value,
        "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => formVisible.value = $event),
        title: '发表',
        width: "50%",
        "destroy-on-close": ""
      }, {
        footer: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createElementVNode */._)("span", _hoisted_15, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
          class: "formModel_cancel",
          onClick: _cache[2] || (_cache[2] = $event => formVisible.value = false)
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[7] || (_cache[7] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("关闭", -1)])),
          _: 1,
          __: [7]
        }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
          class: "formModel_confirm",
          type: "primary",
          onClick: save
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[8] || (_cache[8] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("发表", -1)])),
          _: 1,
          __: [8]
        })])]),
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_form, {
          class: "add_form",
          model: form.value,
          "label-width": "80px"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_row, null, {
            default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_col, {
              span: 24
            }, {
              default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_form_item, {
                prop: "content",
                label: "内容"
              }, {
                default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_editor, {
                  value: form.value.content,
                  placeholder: "请输入内容",
                  class: "editor",
                  onChange: contentChange
                }, null, 8, ["value"])]),
                _: 1
              })]),
              _: 1
            })]),
            _: 1
          })]),
          _: 1
        }, 8, ["model"])]),
        _: 1
      }, 8, ["modelValue"])]);
    };
  }
});
;// CONCATENATED MODULE: ./src/views/pages/messages/list.vue?vue&type=script&setup=true&lang=js
 
;// CONCATENATED MODULE: ../../../../../../../node_modules_front/1/node_modules/mini-css-extract-plugin/dist/loader.js??clonedRuleSet-22.use[0]!../../../../../../../node_modules_front/1/node_modules/css-loader/dist/cjs.js??clonedRuleSet-22.use[1]!../../../../../../../node_modules_front/1/node_modules/vue-loader/dist/stylePostLoader.js!../../../../../../../node_modules_front/1/node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-22.use[2]!../../../../../../../node_modules_front/1/node_modules/sass-loader/dist/cjs.js??clonedRuleSet-22.use[3]!../../../../../../../node_modules_front/1/node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./src/views/pages/messages/list.vue?vue&type=style&index=0&id=09b4ba6a&lang=scss
// extracted by mini-css-extract-plugin

;// CONCATENATED MODULE: ./src/views/pages/messages/list.vue?vue&type=style&index=0&id=09b4ba6a&lang=scss

;// CONCATENATED MODULE: ./src/views/pages/messages/list.vue



;

const __exports__ = listvue_type_script_setup_true_lang_js;

/* harmony default export */ var list = (__exports__);

/***/ })

}]);
//# sourceMappingURL=126.4ca6b9e4.js.map