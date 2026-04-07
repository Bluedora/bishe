"use strict";
(self["webpackChunkvue3_nf0"] = self["webpackChunkvue3_nf0"] || []).push([[344],{

/***/ 3344:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": function() { return /* binding */ formModel; }
});

// EXTERNAL MODULE: ../../../../../../../node_modules_front/1/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var runtime_core_esm_bundler = __webpack_require__(4818);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/1/node_modules/@vue/shared/dist/shared.esm-bundler.js
var shared_esm_bundler = __webpack_require__(5406);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/1/node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var reactivity_esm_bundler = __webpack_require__(3870);
// EXTERNAL MODULE: ./src/assets/avatar.png
var avatar = __webpack_require__(8308);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/1/node_modules/axios/lib/axios.js + 40 modules
var axios = __webpack_require__(362);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/1/node_modules/vue-router/dist/vue-router.esm-bundler.js
var vue_router_esm_bundler = __webpack_require__(1503);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/1/node_modules/vuex/dist/vuex.esm-bundler.js + 5 modules
var vuex_esm_bundler = __webpack_require__(231);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/1/node_modules/emoji-mart-vue-fast/data/all.json
var data_all = __webpack_require__(2238);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/1/node_modules/emoji-mart-vue-fast/src/index.js + 43 modules
var src = __webpack_require__(7556);
;// CONCATENATED MODULE: ../../../../../../../node_modules_front/1/node_modules/thread-loader/dist/cjs.js!../../../../../../../node_modules_front/1/node_modules/babel-loader/lib/index.js??clonedRuleSet-40.use[1]!../../../../../../../node_modules_front/1/node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./src/views/pages/shangpinxinxi/formModel.vue?vue&type=script&setup=true&lang=js


const _hoisted_1 = {
  class: "detail-page"
};
const _hoisted_2 = {
  class: "breadcrumb-wrapper",
  style: {
    "width": "100%"
  }
};
const _hoisted_3 = {
  class: "bread_view"
};
const _hoisted_4 = {
  class: "back_view"
};
const _hoisted_5 = {
  class: "detail_view"
};
const _hoisted_6 = {
  class: "swiper_view"
};
const _hoisted_7 = ["src"];
const _hoisted_8 = {
  class: "info_view"
};
const _hoisted_9 = {
  class: "title_view"
};
const _hoisted_10 = {
  class: "detail_title"
};
const _hoisted_11 = {
  class: "coupon-view"
};
const _hoisted_12 = {
  class: "info_item"
};
const _hoisted_13 = {
  class: "info_price"
};
const _hoisted_14 = {
  class: "info_item"
};
const _hoisted_15 = {
  class: "info_price"
};
const _hoisted_16 = {
  key: 0,
  class: "info_item"
};
const _hoisted_17 = {
  class: "info_price"
};
const _hoisted_18 = {
  class: "info_item"
};
const _hoisted_19 = {
  class: "info_text"
};
const _hoisted_20 = {
  class: "info_item"
};
const _hoisted_21 = {
  class: "info_text"
};
const _hoisted_22 = {
  class: "info_item"
};
const _hoisted_23 = {
  class: "info_text"
};
const _hoisted_24 = {
  class: "info_item"
};
const _hoisted_25 = {
  class: "info_text"
};
const _hoisted_26 = {
  class: "info_item"
};
const _hoisted_27 = {
  class: "info_text"
};
const _hoisted_28 = {
  class: "info_item"
};
const _hoisted_29 = {
  class: "info_text"
};
const _hoisted_30 = {
  class: "info_item"
};
const _hoisted_31 = {
  class: "info_item"
};
const _hoisted_32 = {
  class: "info_text"
};
const _hoisted_33 = {
  class: "info_item"
};
const _hoisted_34 = {
  class: "info_text"
};
const _hoisted_35 = {
  class: "info_item"
};
const _hoisted_36 = {
  class: "info_text"
};
const _hoisted_37 = {
  class: "info_item"
};
const _hoisted_38 = {
  class: "info_text"
};
const _hoisted_39 = {
  class: "btn_view"
};
const _hoisted_40 = {
  class: "btn_view"
};
const _hoisted_41 = ["innerHTML"];
const _hoisted_42 = {
  class: "my_comment_view"
};
const _hoisted_43 = {
  class: "comment_btn"
};
const _hoisted_44 = {
  class: "comment_list"
};
const _hoisted_45 = {
  class: "comment_top"
};
const _hoisted_46 = {
  class: "comment_user"
};
const _hoisted_47 = {
  class: "comment_user_img"
};
const _hoisted_48 = ["src"];
const _hoisted_49 = {
  key: 1,
  src: avatar,
  alt: ""
};
const _hoisted_50 = {
  class: "comment_user_info"
};
const _hoisted_51 = {
  class: "comment_time"
};
const _hoisted_52 = {
  key: 0,
  class: "istop"
};
const _hoisted_53 = {
  class: "zancai-box"
};
const _hoisted_54 = ["onClick"];
const _hoisted_55 = {
  class: "num"
};
const _hoisted_56 = ["onClick"];
const _hoisted_57 = {
  class: "num"
};
const _hoisted_58 = ["onClick"];
const _hoisted_59 = {
  class: "num"
};
const _hoisted_60 = ["onClick"];
const _hoisted_61 = {
  class: "num"
};
const _hoisted_62 = {
  class: "comment_bottom"
};
const _hoisted_63 = ["innerHTML"];
const _hoisted_64 = {
  key: 0,
  class: "comment_action"
};
const _hoisted_65 = ["onClick"];
const _hoisted_66 = {
  key: 1,
  class: "comment_reply"
};
const _hoisted_67 = ["innerHTML"];
const _hoisted_68 = {
  class: "chat_view"
};
const _hoisted_69 = {
  class: "chat-content"
};
const _hoisted_70 = {
  key: 0,
  class: "chat_time"
};
const _hoisted_71 = {
  key: 1,
  class: "right-content"
};
const _hoisted_72 = {
  class: "user"
};
const _hoisted_73 = ["src"];
const _hoisted_74 = {
  class: "content"
};
const _hoisted_75 = {
  key: 2,
  controls: "",
  style: {
    "width": "200px",
    "height": "160px"
  }
};
const _hoisted_76 = ["src"];
const _hoisted_77 = {
  key: 3,
  controls: "",
  style: {
    "height": "40px"
  }
};
const _hoisted_78 = ["src"];
const _hoisted_79 = ["onClick"];
const _hoisted_80 = {
  key: 2,
  class: "left-content"
};
const _hoisted_81 = {
  class: "user"
};
const _hoisted_82 = ["src"];
const _hoisted_83 = {
  class: "content"
};
const _hoisted_84 = {
  key: 2,
  controls: "",
  style: {
    "width": "200px",
    "height": "160px"
  }
};
const _hoisted_85 = ["src"];
const _hoisted_86 = {
  key: 3,
  controls: "",
  style: {
    "height": "40px"
  }
};
const _hoisted_87 = ["src"];
const _hoisted_88 = ["onClick"];
const _hoisted_89 = {
  class: "input_box"
};
const _hoisted_90 = {
  class: "actionBar"
};
const _hoisted_91 = {
  class: "input-row"
};
const _hoisted_92 = {
  class: "send-box"
};
const _hoisted_93 = {
  class: "coupon-list"
};
const _hoisted_94 = {
  class: "box1"
};
const _hoisted_95 = {
  class: "coupon-name"
};
const _hoisted_96 = {
  class: "coupon-condition"
};
const _hoisted_97 = {
  class: "coupon-term"
};
const _hoisted_98 = {
  class: "coupon-remark"
};
const _hoisted_99 = {
  key: 0,
  class: "coupon-limit"
};
const _hoisted_100 = {
  key: 1,
  class: "coupon-limit"
};
const _hoisted_101 = {
  class: "box2"
};
const _hoisted_102 = {
  class: "price"
};
const _hoisted_103 = {
  class: "num"
};
const _hoisted_104 = ["onClick"];
const _hoisted_105 = {
  key: 0,
  class: "noList"
};







const tableName = 'shangpinxinxi';
const formName = '商品信息';
//基础信息

/* harmony default export */ var formModelvue_type_script_setup_true_lang_js = ({
  __name: 'formModel',
  setup(__props) {
    const moment = window.moment;
    const store = (0,vuex_esm_bundler/* useStore */.oR)();
    const user = (0,runtime_core_esm_bundler/* computed */.Fl)(() => store.getters['user/session']);
    const userAvatar = (0,runtime_core_esm_bundler/* computed */.Fl)(() => store.getters['user/avatar']);
    const context = (0,runtime_core_esm_bundler/* getCurrentInstance */.FN)()?.appContext.config.globalProperties;
    const route = (0,vue_router_esm_bundler/* useRoute */.yj)();
    const router = (0,vue_router_esm_bundler/* useRouter */.tv)();
    const baseUrl = (0,reactivity_esm_bundler/* ref */.iH)(context.$config.url);
    //基础信息
    const breadList = (0,reactivity_esm_bundler/* ref */.iH)([{
      name: formName
    }]);
    //权限验证
    const btnAuth = (e, a) => {
      if (centerType.value) {
        return context?.$toolUtil.isBackAuth(e, a);
      } else {
        return context?.$toolUtil.isAuth(e, a);
      }
    };
    //查看权限验证
    const btnFrontAuth = (e, a) => {
      if (centerType.value) {
        return context?.$toolUtil.isBackAuth(e, a);
      } else {
        return context?.$toolUtil.isFrontAuth(e, a);
      }
    };
    // 返回
    const backClick = () => {
      history.back();
    };
    // 轮播图
    const bannerList = (0,reactivity_esm_bundler/* ref */.iH)([]);
    // 详情
    const title = (0,reactivity_esm_bundler/* ref */.iH)('');
    const detail = (0,reactivity_esm_bundler/* ref */.iH)({});
    const activeName = (0,reactivity_esm_bundler/* ref */.iH)('first');
    const getDetail = () => {
      context?.$http({
        url: `${tableName}/detail/${route.query.id}`,
        method: 'get'
      }).then(res => {
        bannerList.value = res.data.data.shangpintupian ? res.data.data.shangpintupian.split(',') : [];
        title.value = res.data.data.shangpinmingcheng;
        if (res.data.data.touxiang) {
          nowfpic.value = res.data.data.touxiang.split(',')[0];
        } else if (res.data.data.headportrait) {
          nowfpic.value = res.data.data.headportrait.split(',')[0];
        }
        detail.value = res.data.data;
        getInCartList();
      });
    };
    // 下载文件
    const downClick = file => {
      if (!file) {
        context?.$toolUtil.message('文件不存在', 'error');
      }
      let arr = file.replace(new RegExp('file/', "g"), "");
      axios/* default.get */.Z.get((location.href.split(context?.$config.name).length > 1 ? location.href.split(context?.$config.name)[0] : '') + context?.$config.name + '/file/download?fileName=' + arr, {
        headers: {
          token: context?.$toolUtil.storageGet('frontToken')
        },
        responseType: "blob"
      }).then(({
        data
      }) => {
        const binaryData = [];
        binaryData.push(data);
        const objectUrl = window.URL.createObjectURL(new Blob(binaryData, {
          type: 'application/pdf;chartset=UTF-8'
        }));
        const a = document.createElement('a');
        a.href = objectUrl;
        a.download = arr;
        // a.click()
        // 下面这个写法兼容火狐
        a.dispatchEvent(new MouseEvent('click', {
          bubbles: true,
          cancelable: true,
          view: window
        }));
        window.URL.revokeObjectURL(data);
      });
    };
    const approvalSave = async form => {
      context.$http.post(`${tableName}/update`, form).then(res => {
        context.$message.success('审核成功');
        approvalRef.value.approvalVisible = false;
        init();
      });
    };
    // 判断是否从个人中心跳转
    const centerType = (0,reactivity_esm_bundler/* ref */.iH)(false);
    const init = () => {
      if (route.query.centerType) {
        centerType.value = true;
      }
      getDetail();
      // 收藏
      getCollect();
      // 评论
      getCommentList();
    };
    // 收藏
    const collectType = (0,reactivity_esm_bundler/* ref */.iH)(false);
    const collectInfo = (0,reactivity_esm_bundler/* ref */.iH)({});
    const getCollect = () => {
      if (context?.$toolUtil.storageGet('frontToken')) {
        context?.$http({
          url: 'storeup/list',
          method: 'get',
          params: {
            page: 1,
            limit: 1,
            type: 1,
            refid: route.query.id,
            tablename: tableName,
            userid: context?.$toolUtil.storageGet('userid')
          }
        }).then(res => {
          if (res.data.data.list.length) {
            collectType.value = true;
            collectInfo.value = res.data.data.list[0];
          } else {
            collectType.value = false;
            collectInfo.value = {};
          }
        });
      }
    };
    // 收藏按钮
    const collectClick = type => {
      if (type == 1 && !collectType.value) {
        let params = {
          name: title.value,
          picture: bannerList.value[0],
          refid: detail.value.id,
          type: type,
          tablename: tableName,
          userid: context?.$toolUtil.storageGet('userid')
        };
        context?.$http({
          url: 'storeup/add',
          method: 'post',
          data: params
        }).then(res => {
          detail.value.storeupNumber += 1;
          context?.$http({
            url: `${tableName}/update`,
            method: 'post',
            data: detail.value
          });
          collectType.value = true;
          getCollect();
          context?.$toolUtil.message('收藏成功', 'success');
        });
      } else if (type == -1 && collectType.value) {
        let ids = [];
        ids.push(collectInfo.value.id);
        context?.$http({
          url: 'storeup/delete',
          method: 'post',
          data: ids
        }).then(res => {
          detail.value.storeupNumber -= 1;
          context?.$http({
            url: `${tableName}/update`,
            method: 'post',
            data: detail.value
          });
          collectInfo.value = {};
          collectType.value = false;
          context?.$toolUtil.message('取消成功', 'success');
        });
      }
    };
    const contentChange = e => {
      commentForm.value.content = e;
    };
    //评论
    const commentForm = (0,reactivity_esm_bundler/* ref */.iH)({
      content: '',
      refid: route.query.id,
      userid: context?.$toolUtil.storageGet('userid'),
      nickname: context?.$toolUtil.storageGet('frontName'),
      avatarurl: context?.$toolUtil.storageGet('headportrait') ? context?.$toolUtil.storageGet('headportrait') : ''
    });
    const commentRules = (0,reactivity_esm_bundler/* ref */.iH)({
      content: [{
        required: true,
        message: '请输入',
        trigger: 'blur'
      }]
    });
    const commentQuery = (0,reactivity_esm_bundler/* ref */.iH)({
      page: 1,
      limit: 10,
      refid: route.query.id,
      sort: 'istop',
      order: 'desc'
    });
    const layouts = (0,reactivity_esm_bundler/* ref */.iH)(["total", "prev", "pager", "next", "sizes"]);
    const commentList = (0,reactivity_esm_bundler/* ref */.iH)([]);
    const commentTotal = (0,reactivity_esm_bundler/* ref */.iH)(0);
    const commentFormRef = (0,reactivity_esm_bundler/* ref */.iH)(null);
    const commentSizeChange = size => {
      commentQuery.value.limit = size;
      getCommentList();
    };
    const commentCurrentChange = page => {
      commentQuery.value.page = page;
      getCommentList();
    };
    const getCommentList = () => {
      context?.$http({
        url: `discuss${tableName}/list`,
        params: commentQuery.value,
        method: 'get'
      }).then(res => {
        commentList.value = res.data.data.list;
        commentTotal.value = res.data.data.total;
      });
    };
    //提交评论
    const commentSave = async () => {
      if (!commentForm.value.content || commentForm.value.content == '<p><br></p>') {
        return context.$message.error("请输入评论内容");
      }
      commentFormRef.value.validate(valid => {
        if (valid) {
          context?.$http({
            url: 'orders/list',
            method: 'get',
            params: {
              page: 1,
              limit: 1,
              status: '已完成',
              goodid: detail.value.id,
              userid: context?.$toolUtil.storageGet('userid')
            }
          }).then(res => {
            if (res.data.data.list.length == 0) {
              context?.$toolUtil.message('请完成订单后再评论！', 'error');
              return false;
            }
            context?.$http({
              url: `discuss${tableName}/add`,
              method: 'post',
              data: commentForm.value
            }).then(res => {
              context.$http.get(`${tableName}/info/${detail.value.id}`).then(res => {
                let detail = res.data.data;
                detail.discussNumber++;
                context.$http.post(`${tableName}/update`, detail).then(() => {
                  getDetail();
                });
              });
              context?.$toolUtil.message('评论成功', 'success');
              resetForm();
              getCommentList();
            });
          });
        }
      });
    };
    const commentDel = item => {
      context.$confirm("确定要删除该评论吗？", "提示").then(() => {
        context.$http.post(`discuss${tableName}/delete`, [item.id]).then(res => {
          if (res.data.code == 0) {
            context.$message.success("删除成功");
            context.$http.get(`${tableName}/info/${detail.value.id}`).then(res => {
              let detail = res.data.data;
              detail.discussNumber--;
              context.$http.post(`${tableName}/update`, detail).then(() => {
                getDetail();
              });
            });
            getCommentList();
          }
        });
      }).catch(() => {});
    };
    const resetForm = () => {
      commentFormRef.value.resetFields();
    };
    const commentZanCaiClick = (item, type) => {
      if (!user.value.id) return context.$message.error("请先登录");
      if (type == 1) {
        //赞
        if (item.tuserids) {
          let arr = item.tuserids.split(',');
          let index = arr.indexOf(`${user.value.id}`);
          if (index != -1) {
            arr.splice(index, 1);
            item.thumbsupnum--;
          } else {
            arr.push(`${user.value.id}`);
            item.thumbsupnum++;
          }
          item.tuserids = arr.join(',');
        } else {
          item.tuserids = `${user.value.id}`;
          item.thumbsupnum++;
        }
        if (item.cuserids) {
          let arr = item.cuserids.split(',');
          let index = arr.indexOf(`${user.value.id}`);
          if (index != -1) {
            //点赞需要取消踩
            arr.splice(index, 1);
            item.crazilynum--;
          }
          item.cuserids = arr.join(',');
        }
      } else {
        //踩
        if (item.cuserids) {
          let arr = item.cuserids.split(',');
          let index = arr.indexOf(`${user.value.id}`);
          console.log(arr, user.value.id);
          if (index != -1) {
            arr.splice(index, 1);
            item.crazilynum--;
          } else {
            arr.push(`${user.value.id}`);
            item.crazilynum++;
          }
          item.cuserids = arr.join(',');
        } else {
          item.cuserids = `${user.value.id}`;
          item.crazilynum++;
        }
        if (item.tuserids) {
          let arr = item.tuserids.split(',');
          let index = arr.indexOf(`${user.value.id}`);
          if (index != -1) {
            //点踩需要取消赞
            arr.splice(index, 1);
            item.thumbsupnum--;
          }
          item.tuserids = arr.join(',');
        }
      }
      context.$http.post(`discuss${tableName}/update`, item).then(res => {
        getCommentList();
      });
    };
    const commentHasZan = (item, type) => {
      if (!user.value.id) return false;
      if (!item.tuserids) return false;
      let arr = item.tuserids.split(',');
      return arr.includes(`${user.value.id}`);
    };
    const commentHasCai = (item, type) => {
      if (!user.value.id) return false;
      if (!item.cuserids) return false;
      let arr = item.cuserids.split(',');
      return arr.includes(`${user.value.id}`);
    };
    //查找是否已添加购物车
    const isInCart = (0,reactivity_esm_bundler/* ref */.iH)(false);
    const getInCartList = () => {
      if (!context?.$toolUtil.storageGet('frontToken')) return;
      context?.$http({
        url: 'cart/list',
        method: 'get',
        params: {
          userid: context?.$toolUtil.storageGet('userid'),
          tablename: tableName,
          goodid: detail.value.id
        }
      }).then(res => {
        if (res.data.data.list.length) {
          isInCart.value = true;
        } else {
          isInCart.value = false;
        }
      });
    };
    const cartForm = (0,reactivity_esm_bundler/* ref */.iH)({
      userid: context?.$toolUtil.storageGet('userid')
    });
    const addCart = () => {
      //单次购买限制
      if (detail.value.onelimittimes > 0 && detail.value.onelimittimes < buyNumber.value) {
        context?.$toolUtil.message(`每人只能购买${detail.value.onelimittimes}件商品`, 'error');
        return false;
      }
      //库存不足
      if (detail.value.alllimittimes <= 0) {
        context?.$toolUtil.message('商品售罄', 'error');
        return false;
      }
      //库存限制
      if (detail.value.alllimittimes > 0 && detail.value.alllimittimes < buyNumber.value) {
        context?.$toolUtil.message('库存不足', 'error');
        return false;
      }
      if (isInCart.value) {
        context?.$toolUtil.message('该商品已在购物车，请前往购买', 'error');
        return false;
      }
      cartForm.value.buynumber = buyNumber.value;
      cartForm.value.goodid = detail.value.id;
      cartForm.value.goodname = title.value;
      cartForm.value.tablename = tableName;
      cartForm.value.picture = bannerList.value[0];
      cartForm.value.shangjiazhanghao = detail.value.shangjiazhanghao;
      cartForm.value.price = detail.value.price;
      cartForm.value.discountprice = detail.value.vipprice;
      context?.$http({
        url: 'cart/save',
        method: 'post',
        data: cartForm.value
      }).then(res => {
        context?.$toolUtil.message('添加成功', 'success');
        getInCartList();
      });
    };
    const buyNumber = (0,reactivity_esm_bundler/* ref */.iH)(1);
    //立即购买
    const buyNow = () => {
      //单次购买限制
      if (detail.value.onelimittimes > 0 && detail.value.onelimittimes < buyNumber.value) {
        context?.$toolUtil.message(`每人只能购买${detail.value.onelimittimes}件商品`, 'error');
        return false;
      }
      //库存不足
      if (detail.value.alllimittimes <= 0) {
        context?.$toolUtil.message('商品售罄', 'error');
        return false;
      }
      //库存限制
      if (detail.value.alllimittimes > 0 && detail.value.alllimittimes < buyNumber.value) {
        context?.$toolUtil.message('库存不足', 'error');
        return false;
      }
      let data = {
        tablename: tableName,
        goodid: detail.value.id,
        goodname: title.value,
        buynumber: buyNumber.value,
        userid: context?.$toolUtil.storageGet('userid'),
        discountprice: detail.value.vipprice,
        shangjiazhanghao: detail.value.shangjiazhanghao,
        picture: bannerList.value[0],
        price: detail.value.price
      };
      context?.$toolUtil.storageSet('orders_good', JSON.stringify([data]));
      let query = {
        type: 1
      };
      router.push({
        path: '/index/order_confirm',
        query: query
      });
    };
    const jfTap = () => {
      //单次购买限制
      if (detail.value.onelimittimes > 0 && detail.value.onelimittimes < buyNumber.value) {
        context?.$toolUtil.message(`每人只能购买${detail.value.onelimittimes}件商品`, 'error');
        return false;
      }
      //库存不足
      if (detail.value.alllimittimes <= 0) {
        context?.$toolUtil.message('商品售罄', 'error');
        return false;
      }
      //库存限制
      if (detail.value.alllimittimes > 0 && detail.value.alllimittimes < buyNumber.value) {
        context?.$toolUtil.message('库存不足', 'error');
        return false;
      }
      let data = {
        tablename: tableName,
        goodid: detail.value.id,
        goodname: title.value,
        buynumber: buyNumber.value,
        userid: context?.$toolUtil.storageGet('userid'),
        price: detail.value.jf,
        discountprice: detail.value.jf ? detail.value.jf : 0,
        shangjiazhanghao: detail.value.shangjiazhanghao,
        picture: bannerList.value[0]
      };
      context?.$toolUtil.storageSet('orders_good', JSON.stringify([data]));
      let query = {
        type: 2
      };
      router.push({
        path: '/index/order_confirm',
        query: query
      });
    };
    //修改
    const editClick = () => {
      router.push(`/index/${tableName}Add?id=${detail.value.id}&&type=edit`);
    };
    //删除
    const delClick = () => {
      ElMessageBox.confirm(`是否删除此${formName}？`, '提示', {
        confirmButtonText: '是',
        cancelButtonText: '否',
        type: 'warning'
      }).then(() => {
        context?.$http({
          url: `${tableName}/delete`,
          method: 'post',
          data: [detail.value.id]
        }).then(res => {
          context?.$toolUtil.message('删除成功', 'success', () => {
            history.back();
          });
        });
      }).catch(_ => {});
    };
    const emojiIndex = new src/* EmojiIndex */.xd(data_all);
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
    };
    const showEmoji = (0,reactivity_esm_bundler/* ref */.iH)(false);
    // 选中emoji
    const handleEmoji = e => {
      chatForm.value.content += e.native;
      showEmoji.value = false;
    };
    const nowfid = (0,reactivity_esm_bundler/* ref */.iH)('');
    const chatVisible = (0,reactivity_esm_bundler/* ref */.iH)(false);
    const chatList = (0,reactivity_esm_bundler/* ref */.iH)([]);
    const chatForm = (0,reactivity_esm_bundler/* ref */.iH)({
      content: ''
    });
    const chatTimer = (0,reactivity_esm_bundler/* ref */.iH)(null);
    const uploadUrl = (0,reactivity_esm_bundler/* ref */.iH)(baseUrl.value + 'file/upload');
    const nowfpic = (0,reactivity_esm_bundler/* ref */.iH)('');
    const nowfname = (0,reactivity_esm_bundler/* ref */.iH)('');
    const chatClick = () => {
      if (detail.value.shangjiazhanghao == user.value.shangjiazhanghao) {
        context.$toolUtil.message('不能给自己发信息', 'error');
        return false;
      }
      context.$http.get('shangjia/query', {
        params: {
          shangjiazhanghao: detail.value.shangjiazhanghao
        }
      }).then(res => {
        if (res.data && res.data.code == 0) {
          nowfid.value = res.data.data.id;
          nowfname.value = res.data.data.shangjiazhanghao;
          nowfpic.value = res.data.data.touxiang.split(',')[0];
          getChatList();
          chatVisible.value = true;
        }
      });
    };
    const sendGoods = () => {
      clearTimeout(chatTimer.value);
      context.$http.get('chatfriend/page', {
        params: {
          uid: user.value.id,
          fid: nowfid.value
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
              tablename: 'shangjia'
            }).then(res => {
              context.$http.post('chatfriend/add', {
                uid: nowfid.value,
                fid: user.value.id,
                type: 2,
                tablename: localStorage.getItem('frontSessionTable'),
                name: localStorage.getItem('frontName'),
                picture: localStorage.getItem('headportrait')
              }).then(res1 => {});
            });
          }
          context.$http.post('chatmessage/add', {
            uid: user.value.id,
            fid: nowfid.value,
            content: bannerList.value[0],
            format: 2
          }).then(res2 => {
            chatForm.value = {
              content: ''
            };
            scrollFlag.value = true;
            getChatList();
          });
        }
      });
    };
    const scrollFlag = (0,reactivity_esm_bundler/* ref */.iH)(true);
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
          chatList.value = res.data.data.list;
          let div = document.getElementsByClassName('chat-content')[0];
          setTimeout(() => {
            if (div) {
              if (div.scrollTop + div.clientHeight == div.scrollHeight || scrollFlag.value) {
                div.scrollTop = div.scrollHeight;
                scrollFlag.value = false;
              }
            }
          }, 0);
          chatTimer.value = setTimeout(() => {
            getChatList();
          }, 5000);
        }
      });
    };
    const chatClose = () => {
      clearTimeout(chatTimer.value);
    };
    const downloadFile = url => {
      if (!url) {
        return false;
      }
      window.open(baseUrl.value + 'file/download?fileName=' + url.replace("file/", ''));
    };
    const uploadSuccess = res => {
      if (res.code == 0) {
        clearTimeout(chatTimer.value);
        context.$http.get('chatfriend/page', {
          params: {
            uid: user.value.id,
            fid: nowfid.value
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
                tablename: 'shangjia'
              }).then(res => {
                context.$http.post('chatfriend/add', {
                  uid: nowfid.value,
                  fid: user.value.id,
                  type: 2,
                  tablename: localStorage.getItem('frontSessionTable'),
                  name: localStorage.getItem('frontName'),
                  picture: localStorage.getItem('headportrait')
                }).then(res1 => {});
              });
            }
            let format;
            if (/(\.png|\.jpg|\.webp)$/i.test(res.file)) {
              //图片
              format = 2;
            } else if (/(\.mp4)$/i.test(res.file)) {
              //mp4视频
              format = 3;
            } else if (/(\.mp3)$/i.test(res.file)) {
              //mp3音频
              format = 5;
            } else {
              //文件
              format = 4;
            }
            context.$http.post('chatmessage/add', {
              uid: user.value.id,
              fid: nowfid.value,
              content: 'file/' + res.file,
              format: format
            }).then(res2 => {
              chatForm.value = {
                content: ''
              };
              scrollFlag.value = true;
              getChatList();
            });
          }
        });
      }
    };
    const addChat = () => {
      if (!chatForm.value.content.trim()) return context.$message.error("消息内容不能为空");
      clearTimeout(chatTimer.value);
      context.$http.get('chatfriend/page', {
        params: {
          uid: user.value.id,
          fid: nowfid.value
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
              tablename: 'shangjia'
            }).then(res => {
              context.$http.post('chatfriend/add', {
                uid: nowfid.value,
                fid: user.value.id,
                type: 2,
                tablename: localStorage.getItem('frontSessionTable'),
                name: localStorage.getItem('frontName'),
                picture: localStorage.getItem('headportrait')
              }).then(res1 => {});
            });
          }
          context.$http.post('chatmessage/add', {
            uid: user.value.id,
            fid: nowfid.value,
            content: chatForm.value.content,
            format: 1
          }).then(res2 => {
            chatForm.value = {
              content: ''
            };
            scrollFlag.value = true;
            getChatList();
          });
        }
      });
    };
    const couponVisible = (0,reactivity_esm_bundler/* ref */.iH)(false);
    const couponList = (0,reactivity_esm_bundler/* ref */.iH)([]);
    const couponClick = () => {
      couponList.value = [];
      couponVisible.value = true;
      getCouponList();
    };
    const getCouponList = () => {
      context.$http.get('coupon/lists').then(res => {
        if (res.data && res.data.code == 0) {
          for (let x in res.data.data) {
            if (changeCoupon(res.data.data[x])) {
              couponList.value.push(res.data.data[x]);
            }
          }
        }
      });
    };
    const changeCoupon = row => {
      if (moment() < moment(row.effectTime) || moment() > moment(row.expireTime)) {
        //当前时间<生效时间||当前时间>过期时间
        return false;
      }
      if (row.shangjiazhanghao == '') {
        return true;
      }
      if (detail.value.shangjiazhanghao != row.shangjiazhanghao) {
        return false;
      }
      return true;
    };
    const getCoupon = item => {
      context.$http.get('mycoupon/page', {
        params: {
          page: 1,
          couponId: item.id
        }
      }).then(res => {
        if (res.data && res.data.code == 0) {
          if (res.data.data.list.length) {
            context?.$toolUtil.message('已领取该优惠券，请前往使用', 'error');
            return false;
          }
          let data = {
            ...item,
            userid: localStorage.getItem('userid'),
            couponId: item.id,
            status: '可使用',
            shangjiazhanghao: item.shangjiazhanghao
          };
          data.couponNumber = new Date().getTime();
          delete data.id;
          delete data.addtime;
          context.$http.post('mycoupon/add', data).then(res => {
            if (res.data && res.data.code == 0) {
              context?.$toolUtil.message('领取成功！', 'success');
            }
          });
        }
      });
    };
    const merchantClick = () => {
      context.$http.get('shangjia/query', {
        params: {
          shangjiazhanghao: detail.value.shangjiazhanghao
        }
      }).then(res => {
        let params = {
          id: res.data.data.id
        };
        if (centerType.value) {
          params.centerType = 1;
        }
        router.push({
          path: '/index/shangjiaDetail',
          query: params
        });
      });
    };
    const isShelvesClick = () => {
      context.$confirm(`是否${detail.value.isShelves == 1 ? '下架' : '上架'}？`).then(() => {
        detail.value.isShelves = detail.value.isShelves == 1 ? 0 : 1;
        context.$http.post('${tableName}/update', detail.value).then(rs => {
          context.$message.success('操作成功！');
        });
      }).catch(() => {});
    };
    (0,runtime_core_esm_bundler/* onMounted */.bv)(() => {
      init();
    });
    return (_ctx, _cache) => {
      const _component_el_breadcrumb_item = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-breadcrumb-item");
      const _component_el_breadcrumb = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-breadcrumb");
      const _component_el_button = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-button");
      const _component_mySwiper = (0,runtime_core_esm_bundler/* resolveComponent */.up)("mySwiper");
      const _component_el_input_number = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-input-number");
      const _component_el_tab_pane = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-tab-pane");
      const _component_editor = (0,runtime_core_esm_bundler/* resolveComponent */.up)("editor");
      const _component_el_form_item = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-form-item");
      const _component_el_form = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-form");
      const _component_el_pagination = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-pagination");
      const _component_el_tabs = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-tabs");
      const _component_el_alert = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-alert");
      const _component_el_image = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-image");
      const _component_Document = (0,runtime_core_esm_bundler/* resolveComponent */.up)("Document");
      const _component_el_icon = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-icon");
      const _component_el_popover = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-popover");
      const _component_FolderAdd = (0,runtime_core_esm_bundler/* resolveComponent */.up)("FolderAdd");
      const _component_el_upload = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-upload");
      const _component_el_input = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-input");
      const _component_el_dialog = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-dialog");
      return (0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_1, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_2, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_3, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_breadcrumb, {
        separator: "",
        class: "breadcrumb"
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_breadcrumb_item, {
          class: "first_breadcrumb",
          to: {
            path: '/'
          }
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[8] || (_cache[8] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("首页", -1)])),
          _: 1,
          __: [8]
        }), ((0,runtime_core_esm_bundler/* openBlock */.wg)(true), (0,runtime_core_esm_bundler/* createElementBlock */.iD)(runtime_core_esm_bundler/* Fragment */.HY, null, (0,runtime_core_esm_bundler/* renderList */.Ko)(breadList.value, (item, index) => {
          return (0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_breadcrumb_item, {
            class: "second_breadcrumb",
            key: index
          }, {
            default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)((0,shared_esm_bundler/* toDisplayString */.zw)(item.name), 1)]),
            _: 2
          }, 1024);
        }), 128))]),
        _: 1
      })]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_4, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
        class: "back_btn",
        onClick: backClick
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[9] || (_cache[9] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("返回", -1)])),
        _: 1,
        __: [9]
      })])]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_5, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_6, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_mySwiper, {
        data: bannerList.value,
        type: 3,
        loop: true,
        navigation: true,
        pagination: false,
        paginationType: 1,
        scrollbar: true,
        slidesPerView: 1,
        spaceBetween: 20,
        autoHeight: true,
        centeredSlides: false,
        freeMode: false,
        effectType: 4,
        direction: "horizontal",
        autoplay: true,
        slidesPerColumn: 1
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(scope => [(0,runtime_core_esm_bundler/* createElementVNode */._)("img", {
          src: scope.row ? (scope.row.startsWith('http') ? '' : baseUrl.value) + scope.row : ''
        }, null, 8, _hoisted_7)]),
        _: 1
      }, 8, ["data"])]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_8, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_9, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_10, [(0,runtime_core_esm_bundler/* createElementVNode */._)("span", null, (0,shared_esm_bundler/* toDisplayString */.zw)(detail.value.shangpinmingcheng), 1)]), !collectType.value ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", {
        key: 0,
        class: "collect_view",
        onClick: _cache[0] || (_cache[0] = $event => collectClick(1))
      }, _cache[10] || (_cache[10] = [(0,runtime_core_esm_bundler/* createElementVNode */._)("i", {
        class: "iconfont icon-likefill4"
      }, null, -1), (0,runtime_core_esm_bundler/* createElementVNode */._)("span", null, "收藏", -1)]))) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), collectType.value ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", {
        key: 1,
        class: "collect_view",
        onClick: _cache[1] || (_cache[1] = $event => collectClick(-1))
      }, _cache[11] || (_cache[11] = [(0,runtime_core_esm_bundler/* createElementVNode */._)("i", {
        class: "iconfont iconfontActive icon-likefill4"
      }, null, -1), (0,runtime_core_esm_bundler/* createElementVNode */._)("span", {
        class: "textActive"
      }, "取消收藏", -1)]))) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true)]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_11, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
        type: "warning",
        size: "small",
        onClick: couponClick
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[12] || (_cache[12] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("优惠券", -1)])),
        _: 1,
        __: [12]
      })]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_12, [_cache[14] || (_cache[14] = (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "info_label"
      }, "价格", -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_13, [_cache[13] || (_cache[13] = (0,runtime_core_esm_bundler/* createElementVNode */._)("span", null, "￥", -1)), (0,runtime_core_esm_bundler/* createTextVNode */.Uk)((0,shared_esm_bundler/* toDisplayString */.zw)(detail.value.price), 1)])]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_14, [_cache[16] || (_cache[16] = (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "info_label"
      }, "会员价", -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_15, [_cache[15] || (_cache[15] = (0,runtime_core_esm_bundler/* createElementVNode */._)("span", null, "￥", -1)), (0,runtime_core_esm_bundler/* createTextVNode */.Uk)((0,shared_esm_bundler/* toDisplayString */.zw)(detail.value.vipprice), 1)])]), detail.value.jf ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_16, [_cache[17] || (_cache[17] = (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "info_label"
      }, "积分", -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_17, (0,shared_esm_bundler/* toDisplayString */.zw)(detail.value.jf), 1)])) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_18, [_cache[18] || (_cache[18] = (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "info_label"
      }, "单次购买", -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_19, (0,shared_esm_bundler/* toDisplayString */.zw)(detail.value.onelimittimes), 1)]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_20, [_cache[19] || (_cache[19] = (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "info_label"
      }, "库存", -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_21, (0,shared_esm_bundler/* toDisplayString */.zw)(detail.value.alllimittimes), 1)]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_22, [_cache[20] || (_cache[20] = (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "info_label"
      }, "商品类型", -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_23, (0,shared_esm_bundler/* toDisplayString */.zw)(detail.value.shangpinleixing), 1)]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_24, [_cache[21] || (_cache[21] = (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "info_label"
      }, "商品简介", -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_25, (0,shared_esm_bundler/* toDisplayString */.zw)(detail.value.shangpinjianjie), 1)]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_26, [_cache[22] || (_cache[22] = (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "info_label"
      }, "收藏数", -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_27, (0,shared_esm_bundler/* toDisplayString */.zw)(detail.value.storeupNumber), 1)]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_28, [_cache[23] || (_cache[23] = (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "info_label"
      }, "评论数", -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_29, (0,shared_esm_bundler/* toDisplayString */.zw)(detail.value.discussNumber), 1)]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_30, [_cache[24] || (_cache[24] = (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "info_label"
      }, "商家账号", -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "info_link",
        onClick: _cache[2] || (_cache[2] = $event => merchantClick()),
        style: {
          "cursor": "pointer"
        }
      }, (0,shared_esm_bundler/* toDisplayString */.zw)(detail.value.shangjiazhanghao), 1)]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_31, [_cache[25] || (_cache[25] = (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "info_label"
      }, "热量", -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_32, (0,shared_esm_bundler/* toDisplayString */.zw)(detail.value.reliang), 1)]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_33, [_cache[26] || (_cache[26] = (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "info_label"
      }, "蛋白", -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_34, (0,shared_esm_bundler/* toDisplayString */.zw)(detail.value.danbai), 1)]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_35, [_cache[27] || (_cache[27] = (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "info_label"
      }, "脂肪", -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_36, (0,shared_esm_bundler/* toDisplayString */.zw)(detail.value.zhifang), 1)]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_37, [_cache[28] || (_cache[28] = (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "info_label"
      }, "碳水", -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_38, (0,shared_esm_bundler/* toDisplayString */.zw)(detail.value.tanshui), 1)]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_39, [detail.value.alllimittimes ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_input_number, {
        key: 0,
        class: "inputNumber",
        modelValue: buyNumber.value,
        "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => buyNumber.value = $event),
        min: 1
      }, null, 8, ["modelValue"])) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), _cache[32] || (_cache[32] = (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "break"
      }, null, -1)), detail.value.alllimittimes ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_button, {
        key: 1,
        class: "addCart_btn",
        type: "primary",
        onClick: addCart
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[29] || (_cache[29] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("加入购物车", -1)])),
        _: 1,
        __: [29]
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), detail.value.alllimittimes ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_button, {
        key: 2,
        class: "buyNow_btn",
        type: "primary",
        onClick: buyNow
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[30] || (_cache[30] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("立即购买", -1)])),
        _: 1,
        __: [30]
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), detail.value.alllimittimes ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_button, {
        key: 3,
        class: "jf_btn",
        type: "primary",
        onClick: jfTap
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[31] || (_cache[31] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("积分兑换", -1)])),
        _: 1,
        __: [31]
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true)]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_40, [btnAuth('shangpinxinxi', '私信') ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_button, {
        key: 0,
        class: "edit_btn",
        type: "primary",
        onClick: chatClick
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[33] || (_cache[33] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("联系TA", -1)])),
        _: 1,
        __: [33]
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), centerType.value ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_button, {
        key: 1,
        class: (0,shared_esm_bundler/* normalizeClass */.C_)(detail.value.isShelves == 1 ? 'del_btn' : 'edit_btn'),
        onClick: isShelvesClick,
        type: "primary"
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)((0,shared_esm_bundler/* toDisplayString */.zw)(detail.value.isShelves == 1 ? '下架' : '上架'), 1)]),
        _: 1
      }, 8, ["class"])) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), centerType.value && btnAuth('shangpinxinxi', '修改') ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_button, {
        key: 2,
        class: "edit_btn",
        type: "primary",
        onClick: editClick
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[34] || (_cache[34] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("修改", -1)])),
        _: 1,
        __: [34]
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), centerType.value && btnAuth('shangpinxinxi', '删除') ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_button, {
        key: 3,
        class: "del_btn",
        type: "danger",
        onClick: delClick
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[35] || (_cache[35] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("删除", -1)])),
        _: 1,
        __: [35]
      })) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true)])])]), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_tabs, {
        type: "border-card",
        modelValue: activeName.value,
        "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => activeName.value = $event),
        class: "tabs_view"
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_tab_pane, {
          label: "商品详情",
          name: "first"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
            innerHTML: detail.value.shangpinxiangqing
          }, null, 8, _hoisted_41)]),
          _: 1
        }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_tab_pane, {
          label: "评论",
          name: "commentActive"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_42, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_form, {
            ref_key: "commentFormRef",
            ref: commentFormRef,
            model: commentForm.value,
            class: "my_comment_form",
            rules: commentRules.value
          }, {
            default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_form_item, {
              prop: "content"
            }, {
              default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_editor, {
                value: commentForm.value.content,
                placeholder: "善语结善缘,恶语伤人心",
                class: "list_editor",
                onChange: contentChange
              }, null, 8, ["value"])]),
              _: 1
            })]),
            _: 1
          }, 8, ["model", "rules"]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_43, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
            class: "add_btn",
            type: "primary",
            onClick: commentSave
          }, {
            default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[36] || (_cache[36] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("立即评论", -1)])),
            _: 1,
            __: [36]
          }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
            class: "reset_btn",
            onClick: resetForm
          }, {
            default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[37] || (_cache[37] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("重置", -1)])),
            _: 1,
            __: [37]
          })])]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_44, [((0,runtime_core_esm_bundler/* openBlock */.wg)(true), (0,runtime_core_esm_bundler/* createElementBlock */.iD)(runtime_core_esm_bundler/* Fragment */.HY, null, (0,runtime_core_esm_bundler/* renderList */.Ko)(commentList.value, (item, index) => {
            return (0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", {
              class: "comment",
              key: index
            }, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_45, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_46, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_47, [item.avatarurl ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("img", {
              key: 0,
              src: baseUrl.value + item.avatarurl,
              alt: ""
            }, null, 8, _hoisted_48)) : ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("img", _hoisted_49))]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_50, (0,shared_esm_bundler/* toDisplayString */.zw)(item.nickname), 1)]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_51, (0,shared_esm_bundler/* toDisplayString */.zw)(item.addtime), 1), item.istop ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_52, _cache[38] || (_cache[38] = [(0,runtime_core_esm_bundler/* createElementVNode */._)("span", {
              class: "iconfont icon-flight-takeoff-fill"
            }, null, -1), (0,runtime_core_esm_bundler/* createTextVNode */.Uk)("置顶 ", -1)]))) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_53, [commentHasZan(item, 1) ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", {
              key: 0,
              class: "zan-item active",
              onClick: $event => commentZanCaiClick(item, 1),
              style: {
                "cursor": "pointer"
              }
            }, [_cache[39] || (_cache[39] = (0,runtime_core_esm_bundler/* createElementVNode */._)("span", {
              class: "iconfont icon-thumb-up-fill2"
            }, null, -1)), _cache[40] || (_cache[40] = (0,runtime_core_esm_bundler/* createElementVNode */._)("span", {
              class: "label"
            }, "赞", -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("span", _hoisted_55, "(" + (0,shared_esm_bundler/* toDisplayString */.zw)(item.thumbsupnum) + ")", 1)], 8, _hoisted_54)) : ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", {
              key: 1,
              class: "zan-item",
              onClick: $event => commentZanCaiClick(item, 1),
              style: {
                "cursor": "pointer"
              }
            }, [_cache[41] || (_cache[41] = (0,runtime_core_esm_bundler/* createElementVNode */._)("span", {
              class: "iconfont icon-thumb-up-line2"
            }, null, -1)), _cache[42] || (_cache[42] = (0,runtime_core_esm_bundler/* createElementVNode */._)("span", {
              class: "label"
            }, "赞", -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("span", _hoisted_57, "(" + (0,shared_esm_bundler/* toDisplayString */.zw)(item.thumbsupnum) + ")", 1)], 8, _hoisted_56)), commentHasCai(item, 1) ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", {
              key: 2,
              class: "cai-item active",
              onClick: $event => commentZanCaiClick(item, -1),
              style: {
                "cursor": "pointer"
              }
            }, [_cache[43] || (_cache[43] = (0,runtime_core_esm_bundler/* createElementVNode */._)("span", {
              class: "iconfont icon-thumb-down-fill2"
            }, null, -1)), _cache[44] || (_cache[44] = (0,runtime_core_esm_bundler/* createElementVNode */._)("span", {
              class: "label"
            }, "踩", -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("span", _hoisted_59, "(" + (0,shared_esm_bundler/* toDisplayString */.zw)(item.crazilynum) + ")", 1)], 8, _hoisted_58)) : ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", {
              key: 3,
              class: "cai-item",
              onClick: $event => commentZanCaiClick(item, -1),
              style: {
                "cursor": "pointer"
              }
            }, [_cache[45] || (_cache[45] = (0,runtime_core_esm_bundler/* createElementVNode */._)("span", {
              class: "iconfont icon-thumb-down-line2"
            }, null, -1)), _cache[46] || (_cache[46] = (0,runtime_core_esm_bundler/* createElementVNode */._)("span", {
              class: "label"
            }, "踩", -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("span", _hoisted_61, "(" + (0,shared_esm_bundler/* toDisplayString */.zw)(item.crazilynum) + ")", 1)], 8, _hoisted_60))])]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_62, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
              class: "comment_content",
              innerHTML: item.content
            }, null, 8, _hoisted_63), item.userid == user.value.id ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_64, [(0,runtime_core_esm_bundler/* createElementVNode */._)("span", {
              class: "del",
              onClick: $event => commentDel(item),
              style: {
                "cursor": "pointer"
              }
            }, "删除", 8, _hoisted_65)])) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), item.reply ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_66, [_cache[47] || (_cache[47] = (0,runtime_core_esm_bundler/* createTextVNode */.Uk)(" 回复：", -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("span", {
              innerHTML: item.reply
            }, null, 8, _hoisted_67)])) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true)])]);
          }), 128))]), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_pagination, {
            background: "",
            layout: layouts.value.join(','),
            total: commentTotal.value,
            "page-size": commentQuery.value.limit,
            "prev-text": "<<",
            "next-text": ">>",
            "hide-on-single-page": false,
            onSizeChange: commentSizeChange,
            onCurrentChange: commentCurrentChange
          }, null, 8, ["layout", "total", "page-size"])]),
          _: 1
        })]),
        _: 1
      }, 8, ["modelValue"]), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_dialog, {
        modelValue: chatVisible.value,
        "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => chatVisible.value = $event),
        title: nowfname.value,
        width: "70%",
        "destroy-on-close": "",
        onClose: chatClose,
        class: "chat-dialog"
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_68, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_69, [((0,runtime_core_esm_bundler/* openBlock */.wg)(true), (0,runtime_core_esm_bundler/* createElementBlock */.iD)(runtime_core_esm_bundler/* Fragment */.HY, null, (0,runtime_core_esm_bundler/* renderList */.Ko)(chatList.value, (item, index) => {
          return (0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", {
            class: "chat-item",
            key: item.id
          }, [index > 1 && (0,reactivity_esm_bundler/* unref */.SU)(moment)(chatList.value[index - 1].addtime).date() != (0,reactivity_esm_bundler/* unref */.SU)(moment)(item.addtime).date() || index == 0 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_70, (0,shared_esm_bundler/* toDisplayString */.zw)(item.addtime), 1)) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), item.uid == user.value.id ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_71, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_72, [(0,runtime_core_esm_bundler/* createElementVNode */._)("span", null, (0,shared_esm_bundler/* toDisplayString */.zw)((0,reactivity_esm_bundler/* unref */.SU)(store).getters['user/username']), 1), (0,runtime_core_esm_bundler/* createElementVNode */._)("img", {
            src: (0,reactivity_esm_bundler/* unref */.SU)(store).getters['user/avatar'],
            style: {
              "width": "50px",
              "height": "50px"
            }
          }, null, 8, _hoisted_73)]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_74, [item.format == 1 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_alert, {
            key: 0,
            class: "text-content",
            title: item.content,
            closable: false,
            type: "success"
          }, null, 8, ["title"])) : item.format == 2 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_image, {
            key: 1,
            src: baseUrl.value + item.content,
            class: "chat_img",
            fit: "scale-down",
            "preview-src-list": [baseUrl.value + item.content]
          }, null, 8, ["src", "preview-src-list"])) : item.format == 3 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("video", _hoisted_75, [(0,runtime_core_esm_bundler/* createElementVNode */._)("source", {
            src: baseUrl.value + item.content
          }, null, 8, _hoisted_76)])) : item.format == 5 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("audio", _hoisted_77, [(0,runtime_core_esm_bundler/* createElementVNode */._)("source", {
            src: baseUrl.value + item.content
          }, null, 8, _hoisted_78)])) : ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", {
            key: 4,
            onClick: $event => downloadFile(item.content),
            class: "chat-file",
            style: {
              "display": "flex",
              "align-items": "center",
              "gap": "10px",
              "border": "1px solid #999",
              "padding": "10px",
              "cursor": "pointer"
            }
          }, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_icon, {
            style: {
              "font-size": "30px"
            }
          }, {
            default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_Document)]),
            _: 1
          }), _cache[48] || (_cache[48] = (0,runtime_core_esm_bundler/* createElementVNode */._)("span", null, "点击下载", -1))], 8, _hoisted_79))])])) : ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_80, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_81, [(0,runtime_core_esm_bundler/* createElementVNode */._)("span", null, (0,shared_esm_bundler/* toDisplayString */.zw)(nowfname.value), 1), (0,runtime_core_esm_bundler/* createElementVNode */._)("img", {
            src: baseUrl.value + nowfpic.value,
            style: {
              "width": "50px",
              "height": "50px"
            }
          }, null, 8, _hoisted_82)]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_83, [item.format == 1 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_alert, {
            key: 0,
            class: "text-content",
            title: item.content,
            closable: false,
            type: "warning"
          }, null, 8, ["title"])) : item.format == 2 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_image, {
            key: 1,
            src: baseUrl.value + item.content,
            class: "chat_img",
            fit: "scale-down",
            "preview-src-list": [baseUrl.value + item.content]
          }, null, 8, ["src", "preview-src-list"])) : item.format == 3 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("video", _hoisted_84, [(0,runtime_core_esm_bundler/* createElementVNode */._)("source", {
            src: baseUrl.value + item.content
          }, null, 8, _hoisted_85)])) : item.format == 5 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("audio", _hoisted_86, [(0,runtime_core_esm_bundler/* createElementVNode */._)("source", {
            src: baseUrl.value + item.content
          }, null, 8, _hoisted_87)])) : ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", {
            key: 4,
            onClick: $event => downloadFile(item.content),
            class: "chat-file",
            style: {
              "display": "flex",
              "align-items": "center",
              "gap": "10px",
              "border": "1px solid #999",
              "padding": "10px",
              "cursor": "pointer"
            }
          }, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_icon, {
            style: {
              "font-size": "30px"
            }
          }, {
            default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_Document)]),
            _: 1
          }), _cache[49] || (_cache[49] = (0,runtime_core_esm_bundler/* createElementVNode */._)("span", null, "点击下载", -1))], 8, _hoisted_88))])])), _cache[50] || (_cache[50] = (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
            class: "clear-float"
          }, null, -1))]);
        }), 128))]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_89, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_90, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_popover, {
          title: "表情",
          width: "auto",
          trigger: "click",
          placement: "top"
        }, {
          reference: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[51] || (_cache[51] = [(0,runtime_core_esm_bundler/* createElementVNode */._)("i", {
            class: "iconfont icon-xiaolian expression-icon-btn",
            style: {
              "font-size": "24px"
            }
          }, null, -1)])),
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)((0,reactivity_esm_bundler/* unref */.SU)(src/* Picker */.cW), {
            data: (0,reactivity_esm_bundler/* unref */.SU)(emojiIndex),
            emojiSize: 24,
            showPreview: showEmoji.value,
            infiniteScroll: false,
            set: "apple",
            onSelect: handleEmoji,
            showSearch: false,
            i18n: emojiI18n
          }, null, 8, ["data", "showPreview"])]),
          _: 1
        }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_upload, {
          class: "upload",
          action: uploadUrl.value,
          "on-success": uploadSuccess,
          "show-file-list": false,
          accept: "image/*,.mp4,.mp3"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_icon, {
            style: {
              "font-size": "28px"
            }
          }, {
            default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_FolderAdd)]),
            _: 1
          })]),
          _: 1
        }, 8, ["action"])]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_91, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_input, {
          class: "textarea",
          type: "textarea",
          modelValue: chatForm.value.content,
          "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => chatForm.value.content = $event)
        }, null, 8, ["modelValue"])]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_92, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
          class: "change_btn",
          onClick: sendGoods
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[52] || (_cache[52] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("详情图发送", -1)])),
          _: 1,
          __: [52]
        }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
          class: "send",
          type: "primary",
          onClick: addChat
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[53] || (_cache[53] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("发送", -1)])),
          _: 1,
          __: [53]
        })])])])]),
        _: 1
      }, 8, ["modelValue", "title"]), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_dialog, {
        class: "detail-coupon-dialog",
        title: "优惠券",
        modelValue: couponVisible.value,
        "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => couponVisible.value = $event),
        width: "85%"
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_93, [((0,runtime_core_esm_bundler/* openBlock */.wg)(true), (0,runtime_core_esm_bundler/* createElementBlock */.iD)(runtime_core_esm_bundler/* Fragment */.HY, null, (0,runtime_core_esm_bundler/* renderList */.Ko)(couponList.value, (item, index) => {
          return (0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", {
            class: "item",
            key: index
          }, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_94, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_95, (0,shared_esm_bundler/* toDisplayString */.zw)(item.couponName), 1), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_96, "满" + (0,shared_esm_bundler/* toDisplayString */.zw)(item.fullAmount) + "减" + (0,shared_esm_bundler/* toDisplayString */.zw)(item.discountAmount), 1), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_97, (0,shared_esm_bundler/* toDisplayString */.zw)(item.effectTime) + "-" + (0,shared_esm_bundler/* toDisplayString */.zw)(item.expireTime), 1), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_98, (0,shared_esm_bundler/* toDisplayString */.zw)(item.remark), 1), item.shangjiazhanghao ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_99, "仅限 " + (0,shared_esm_bundler/* toDisplayString */.zw)(item.shangjiazhanghao) + " 商品可使用", 1)) : ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_100, "全品类商品可使用"))]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_101, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_102, [_cache[54] || (_cache[54] = (0,runtime_core_esm_bundler/* createTextVNode */.Uk)("￥", -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("span", _hoisted_103, (0,shared_esm_bundler/* toDisplayString */.zw)(item.discountAmount), 1)]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
            class: "btn",
            onClick: $event => getCoupon(item)
          }, "立即领取", 8, _hoisted_104)])]);
        }), 128)), !couponList.value.length ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_105, " 暂无优惠券 ")) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true)])]),
        _: 1
      }, 8, ["modelValue"])]);
    };
  }
});
;// CONCATENATED MODULE: ./src/views/pages/shangpinxinxi/formModel.vue?vue&type=script&setup=true&lang=js
 
;// CONCATENATED MODULE: ../../../../../../../node_modules_front/1/node_modules/mini-css-extract-plugin/dist/loader.js??clonedRuleSet-22.use[0]!../../../../../../../node_modules_front/1/node_modules/css-loader/dist/cjs.js??clonedRuleSet-22.use[1]!../../../../../../../node_modules_front/1/node_modules/vue-loader/dist/stylePostLoader.js!../../../../../../../node_modules_front/1/node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-22.use[2]!../../../../../../../node_modules_front/1/node_modules/sass-loader/dist/cjs.js??clonedRuleSet-22.use[3]!../../../../../../../node_modules_front/1/node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./src/views/pages/shangpinxinxi/formModel.vue?vue&type=style&index=0&id=3cf0a742&lang=scss&scoped=true
// extracted by mini-css-extract-plugin

;// CONCATENATED MODULE: ./src/views/pages/shangpinxinxi/formModel.vue?vue&type=style&index=0&id=3cf0a742&lang=scss&scoped=true

// EXTERNAL MODULE: ../../../../../../../node_modules_front/1/node_modules/vue-loader/dist/exportHelper.js
var exportHelper = __webpack_require__(3815);
;// CONCATENATED MODULE: ./src/views/pages/shangpinxinxi/formModel.vue



;


const __exports__ = /*#__PURE__*/(0,exportHelper/* default */.Z)(formModelvue_type_script_setup_true_lang_js, [['__scopeId',"data-v-3cf0a742"]])

/* harmony default export */ var formModel = (__exports__);

/***/ })

}]);
//# sourceMappingURL=344.9cbdbac9.js.map