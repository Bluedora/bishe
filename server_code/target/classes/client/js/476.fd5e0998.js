"use strict";
(self["webpackChunkvue3_nf0"] = self["webpackChunkvue3_nf0"] || []).push([[476],{

/***/ 1067:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "Z": function() { return /* binding */ formModel; }
});

// EXTERNAL MODULE: ../../../../../../../node_modules_front/1/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var runtime_core_esm_bundler = __webpack_require__(4818);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/1/node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var reactivity_esm_bundler = __webpack_require__(3870);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/1/node_modules/@vue/shared/dist/shared.esm-bundler.js
var shared_esm_bundler = __webpack_require__(5406);
;// CONCATENATED MODULE: ../../../../../../../node_modules_front/1/node_modules/thread-loader/dist/cjs.js!../../../../../../../node_modules_front/1/node_modules/babel-loader/lib/index.js??clonedRuleSet-40.use[1]!../../../../../../../node_modules_front/1/node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./src/components/location.vue?vue&type=script&setup=true&lang=js

const _hoisted_1 = {
  class: "aMapMain"
};
const _hoisted_2 = {
  class: "aMap"
};
const _hoisted_3 = {
  class: "aMapAddress"
};
const _hoisted_4 = {
  class: "formModel_btn_box"
};

/* harmony default export */ var locationvue_type_script_setup_true_lang_js = ({
  __name: 'location',
  props: {
    position: {
      // 父组件传进来的默认坐标
      type: Object,
      default: {
        longitude: 113.887902,
        latitude: 22.554732,
        fulladdress: ''
      }
    },
    modelValue: {}
  },
  emits: ['mapData'],
  setup(__props, {
    expose: __expose,
    emit: __emit
  }) {
    const props = __props;
    const mapVisible = (0,reactivity_esm_bundler/* ref */.iH)(false);
    const formKey = (0,reactivity_esm_bundler/* ref */.iH)('');
    const mapShow = key => {
      if (formKey) {
        //如果有指定保存的位置modelValue[formKey]，则将后续选取的位置保存到其中
        formKey.value = key;
      }
      initMapInfo();
      mapVisible.value = true;
    };
    //声明父级调用
    __expose({
      mapShow
    });
    const emit = __emit;
    const zoom = (0,reactivity_esm_bundler/* ref */.iH)(16);
    const center = (0,reactivity_esm_bundler/* ref */.iH)([]);
    const componentMarker = (0,reactivity_esm_bundler/* ref */.iH)({
      position: [props.position.longitude, props.position.latitude],
      visible: true,
      draggable: false
    });
    const thePosition = (0,reactivity_esm_bundler/* ref */.iH)({});

    /** 接受父组件传值进行赋值 初始化地图数据*/
    const initMapInfo = () => {
      //高德组件用的是缩写，所以需要重新建个对象赋值
      if (formKey.value) {
        let arr = props.modelValue[formKey.value]?.split(',');
        if (arr.length == 3) {
          thePosition.value.lng = arr[0];
          thePosition.value.lat = arr[1];
          thePosition.value.fulladdress = arr[2];
        } else {
          thePosition.value.lng = 113.887902;
          thePosition.value.lat = 22.554732;
        }
      } else {
        thePosition.value = props.position;
        thePosition.value.lng = props.position.longitude || 113.887902;
        thePosition.value.lat = props.position.latitude || 22.554732;
      }
      //视图中心定位在坐标位置
      center.value = [thePosition.value.lng, thePosition.value.lat];
      //标记点定位在坐标位置
      componentMarker.value.position = center.value;
    };

    /** 地图初始化完成钩子*/
    const initMap = e => {};
    //获取当前位置
    const getLocation = e => {
      let position = [e.position.lng, e.position.lat];
      componentMarker.value.position = position;
      center.value = position;
      getAddress(position);
    };
    const getLocationError = e => {
      window.ElMessage.error("获取定位失败，详情查看浏览器控制台");
      console.log(e);
      console.log("请检查浏览器是否允许定位，登录高德开发者平台创建并替换系统中的高德key和密钥(main.js中)");
    };
    //点击描点
    const clickMap = e => {
      let position = [e.lnglat.lng, e.lnglat.lat];
      center.value = position;
      componentMarker.value.position = position;
      getAddress(position);
    };
    /** 选取搜索结果 */
    const selectPoi = e => {
      let poi = e.poi;
      if (poi.address.length > 0 && poi.location != undefined && poi.location != null && poi.location != '') {
        let position = [e.poi.location.lng, e.poi.location.lat];
        center.value = position;
        componentMarker.value.position = position;
        getAddress(position);
      } else {
        ElMessage.warning("未获取到该地点定位信息");
      }
    };
    //获取详细地址
    const getAddress = position => {
      var geocoder = new AMap.Geocoder({
        radius: 1000,
        extensions: 'all'
      });
      geocoder.getAddress(position, function (status, result) {
        thePosition.value = {
          lng: position[0],
          //经度
          lat: position[1],
          //纬度
          fulladdress: '' //详细地址
        };

        let reg = /.+?(省|市|自治区|自治州|盟|旗|县|区)/g; // 截取地图地址
        let detailedAddress = result.regeocode.formattedAddress;
        let districtList = detailedAddress.match(reg);
        if (districtList.length < 3) {
          thePosition.value.city = districtList[0];
          thePosition.value.zone = districtList[1];
        } else {
          thePosition.value.city = districtList[1];
          thePosition.value.zone = districtList[2];
        }
        thePosition.value.province = districtList[0];
        thePosition.value.fulladdress = detailedAddress;
      });
    };
    const chooseMapClick = () => {
      if (!thePosition.value.fulladdress) return ElMessage.error("请选择地址");
      if (formKey.value) {
        props.modelValue[formKey.value] = `${thePosition.value.lng},${thePosition.value.lat},${thePosition.value.fulladdress}`;
        emit('update:modelValue', props.modelValue);
      }
      emit('mapData', thePosition.value); // 传值到父组件
      mapVisible.value = false;
    };
    return (_ctx, _cache) => {
      const _component_el_amap_search_box = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-amap-search-box");
      const _component_el_amap_marker = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-amap-marker");
      const _component_el_amap_control_geolocation = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-amap-control-geolocation");
      const _component_el_amap = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-amap");
      const _component_el_button = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-button");
      const _component_el_dialog = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-dialog");
      return (0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", null, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_dialog, {
        modelValue: mapVisible.value,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => mapVisible.value = $event),
        title: '选择地点',
        width: "70%",
        "destroy-on-close": ""
      }, {
        footer: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createElementVNode */._)("span", _hoisted_4, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
          class: "formModel_confirm",
          onClick: chooseMapClick
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[4] || (_cache[4] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("确定位置", -1)])),
          _: 1,
          __: [4]
        })])]),
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_1, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_2, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_amap, {
          ref: "mapRef",
          "min-zoom": 8,
          "max-zoom": 22,
          center: center.value,
          zoom: zoom.value,
          onClick: clickMap,
          onInit: initMap
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_amap_search_box, {
            onSelect: selectPoi,
            onChoose: selectPoi
          }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_amap_marker, {
            position: componentMarker.value.position,
            content: componentMarker.value.content
          }, null, 8, ["position", "content"]), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_amap_control_geolocation, {
            onComplete: getLocation,
            onError: getLocationError,
            extensions: "all"
          })]),
          _: 1
        }, 8, ["center", "zoom"])]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_3, [(0,runtime_core_esm_bundler/* createElementVNode */._)("p", null, [_cache[1] || (_cache[1] = (0,runtime_core_esm_bundler/* createElementVNode */._)("span", null, "坐标：", -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("span", null, (0,shared_esm_bundler/* toDisplayString */.zw)(thePosition.value.lng), 1), _cache[2] || (_cache[2] = (0,runtime_core_esm_bundler/* createTextVNode */.Uk)("， ", -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("span", null, (0,shared_esm_bundler/* toDisplayString */.zw)(thePosition.value.lat), 1)]), (0,runtime_core_esm_bundler/* createElementVNode */._)("p", null, [_cache[3] || (_cache[3] = (0,runtime_core_esm_bundler/* createElementVNode */._)("span", null, "地址：", -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("span", null, (0,shared_esm_bundler/* toDisplayString */.zw)(thePosition.value.fulladdress), 1)])])])]),
        _: 1
      }, 8, ["modelValue"])]);
    };
  }
});
;// CONCATENATED MODULE: ./src/components/location.vue?vue&type=script&setup=true&lang=js
 
;// CONCATENATED MODULE: ../../../../../../../node_modules_front/1/node_modules/mini-css-extract-plugin/dist/loader.js??clonedRuleSet-22.use[0]!../../../../../../../node_modules_front/1/node_modules/css-loader/dist/cjs.js??clonedRuleSet-22.use[1]!../../../../../../../node_modules_front/1/node_modules/vue-loader/dist/stylePostLoader.js!../../../../../../../node_modules_front/1/node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-22.use[2]!../../../../../../../node_modules_front/1/node_modules/sass-loader/dist/cjs.js??clonedRuleSet-22.use[3]!../../../../../../../node_modules_front/1/node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./src/components/location.vue?vue&type=style&index=0&id=21665cd1&lang=scss
// extracted by mini-css-extract-plugin

;// CONCATENATED MODULE: ./src/components/location.vue?vue&type=style&index=0&id=21665cd1&lang=scss

;// CONCATENATED MODULE: ./src/components/location.vue



;

const __exports__ = locationvue_type_script_setup_true_lang_js;

/* harmony default export */ var components_location = (__exports__);
;// CONCATENATED MODULE: ../../../../../../../node_modules_front/1/node_modules/thread-loader/dist/cjs.js!../../../../../../../node_modules_front/1/node_modules/babel-loader/lib/index.js??clonedRuleSet-40.use[1]!../../../../../../../node_modules_front/1/node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./src/views/pages/shop_address/formModel.vue?vue&type=script&setup=true&lang=js

const formModelvue_type_script_setup_true_lang_js_hoisted_1 = {
  class: "formModel_btn_box"
};


/* harmony default export */ var formModelvue_type_script_setup_true_lang_js = ({
  __name: 'formModel',
  emits: ['formModelChange'],
  setup(__props, {
    expose: __expose,
    emit: __emit
  }) {
    const context = (0,runtime_core_esm_bundler/* getCurrentInstance */.FN)()?.appContext.config.globalProperties;
    const id = (0,reactivity_esm_bundler/* ref */.iH)(0);
    const form = (0,reactivity_esm_bundler/* ref */.iH)({});
    const formRef = (0,reactivity_esm_bundler/* ref */.iH)(null);
    const formVisible = (0,reactivity_esm_bundler/* ref */.iH)(false);
    const formTitle = (0,reactivity_esm_bundler/* ref */.iH)('');
    const resetForm = () => {
      form.value = {
        userid: context?.$toolUtil.storageGet('userid'),
        name: '',
        phone: '',
        isdefault: '是',
        address: ''
      };
    };
    //匹配手机号码
    const validateMobile = (rule, value, callback) => {
      if (!value) {
        callback();
      } else if (!context?.$toolUtil.isMobile(value)) {
        callback(new Error("请输入正确的手机号码"));
      } else {
        callback();
      }
    };
    const rules = {
      name: [{
        required: true,
        message: '请输入联系人',
        trigger: 'blur'
      }],
      phone: [{
        required: true,
        message: '请输入联系人',
        trigger: 'blur'
      }, {
        required: true,
        validator: validateMobile,
        trigger: 'blur'
      }],
      address: [{
        required: true,
        message: '请选择收货地址',
        trigger: 'blur'
      }]
    };
    const save = () => {
      formRef.value.validate(valid => {
        if (valid) {
          context?.$http({
            url: `address/${form.value.id ? 'update' : 'add'}`,
            method: 'post',
            data: form.value
          }).then(res => {
            context?.$toolUtil.message(`保存成功`, 'success', () => {
              formVisible.value = false;
              emit('formModelChange');
            });
          });
        }
      });
    };
    //选择地址
    const locationRef = (0,reactivity_esm_bundler/* ref */.iH)(null);
    const locationClick = () => {
      locationRef.value.mapShow();
    };
    const getAddress = e => {
      form.value.longitude = e.lng;
      form.value.latitude = e.lat;
      form.value.address = e.fulladdress;
      form.value.fulladdress = e.fulladdress;
    };
    //初始化
    const init = (refid = null, text) => {
      resetForm();
      if (refid) {
        id.value = refid;
        getInfo();
      }
      formTitle.value = text;
      formVisible.value = true;
    };
    //声明父级调用
    __expose({
      init
    });
    //回调父级方法
    const emit = __emit;
    const getInfo = () => {
      context?.$http({
        url: `address/detail/${id.value}`,
        method: 'get'
      }).then(res => {
        form.value = res.data.data;
      });
    };
    return (_ctx, _cache) => {
      const _component_el_input = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-input");
      const _component_el_form_item = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-form-item");
      const _component_el_col = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-col");
      const _component_el_radio = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-radio");
      const _component_el_radio_group = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-radio-group");
      const _component_el_form = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-form");
      const _component_el_button = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-button");
      const _component_el_dialog = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-dialog");
      return (0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", null, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_dialog, {
        class: "edit_view",
        modelValue: formVisible.value,
        "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => formVisible.value = $event),
        title: formTitle.value,
        width: "60%",
        "destroy-on-close": ""
      }, {
        footer: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createElementVNode */._)("span", formModelvue_type_script_setup_true_lang_js_hoisted_1, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
          class: "formModel_cancel",
          onClick: _cache[4] || (_cache[4] = $event => formVisible.value = false)
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[6] || (_cache[6] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("关闭", -1)])),
          _: 1,
          __: [6]
        }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
          class: "formModel_confirm",
          type: "primary",
          onClick: save
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[7] || (_cache[7] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("保存", -1)])),
          _: 1,
          __: [7]
        })])]),
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_form, {
          class: "add_form",
          model: form.value,
          "label-width": "80px",
          ref_key: "formRef",
          ref: formRef,
          rules: rules
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_col, {
            span: 12
          }, {
            default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_form_item, {
              prop: "name",
              label: "联系人"
            }, {
              default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_input, {
                class: "list_inp",
                modelValue: form.value.name,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => form.value.name = $event),
                placeholder: "请输入联系人"
              }, null, 8, ["modelValue"])]),
              _: 1
            })]),
            _: 1
          }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_col, {
            span: 12
          }, {
            default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_form_item, {
              prop: "phone",
              label: "手机号"
            }, {
              default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_input, {
                class: "list_inp",
                modelValue: form.value.phone,
                "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => form.value.phone = $event),
                placeholder: "请输入手机号"
              }, null, 8, ["modelValue"])]),
              _: 1
            })]),
            _: 1
          }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_col, {
            span: 12
          }, {
            default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_form_item, {
              prop: "address",
              label: "地址"
            }, {
              default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_input, {
                class: "list_inp",
                modelValue: form.value.address,
                "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => form.value.address = $event),
                placeholder: "请选择地址",
                readonly: "",
                onClick: locationClick
              }, null, 8, ["modelValue"])]),
              _: 1
            })]),
            _: 1
          }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_col, {
            span: 12
          }, {
            default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_form_item, {
              prop: "isdefault",
              label: "默认地址"
            }, {
              default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_radio_group, {
                class: "list_radio",
                modelValue: form.value.isdefault,
                "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => form.value.isdefault = $event)
              }, {
                default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_radio, {
                  label: "是"
                }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_radio, {
                  label: "否"
                })]),
                _: 1
              }, 8, ["modelValue"])]),
              _: 1
            })]),
            _: 1
          })]),
          _: 1
        }, 8, ["model"])]),
        _: 1
      }, 8, ["modelValue", "title"]), (0,runtime_core_esm_bundler/* createVNode */.Wm)(components_location, {
        ref_key: "locationRef",
        ref: locationRef,
        position: form.value,
        onMapData: getAddress
      }, null, 8, ["position"])]);
    };
  }
});
;// CONCATENATED MODULE: ./src/views/pages/shop_address/formModel.vue?vue&type=script&setup=true&lang=js
 
;// CONCATENATED MODULE: ./src/views/pages/shop_address/formModel.vue



const formModel_exports_ = formModelvue_type_script_setup_true_lang_js;

/* harmony default export */ var formModel = (formModel_exports_);

/***/ }),

/***/ 8476:
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "default": function() { return /* binding */ shop_order_confirm; }
});

// EXTERNAL MODULE: ../../../../../../../node_modules_front/1/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var runtime_core_esm_bundler = __webpack_require__(4818);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/1/node_modules/@vue/shared/dist/shared.esm-bundler.js
var shared_esm_bundler = __webpack_require__(5406);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/1/node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var reactivity_esm_bundler = __webpack_require__(3870);
// EXTERNAL MODULE: ./src/views/pages/shop_address/formModel.vue + 7 modules
var formModel = __webpack_require__(1067);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/1/node_modules/vue-router/dist/vue-router.esm-bundler.js
var vue_router_esm_bundler = __webpack_require__(1503);
// EXTERNAL MODULE: ../../../../../../../node_modules_front/1/node_modules/vuex/dist/vuex.esm-bundler.js + 5 modules
var vuex_esm_bundler = __webpack_require__(231);
;// CONCATENATED MODULE: ../../../../../../../node_modules_front/1/node_modules/thread-loader/dist/cjs.js!../../../../../../../node_modules_front/1/node_modules/babel-loader/lib/index.js??clonedRuleSet-40.use[1]!../../../../../../../node_modules_front/1/node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./src/views/pages/shop_order/confirm.vue?vue&type=script&setup=true&lang=js

const _hoisted_1 = {
  class: "confirm-page"
};
const _hoisted_2 = {
  class: "add_view"
};
const _hoisted_3 = ["src"];
const _hoisted_4 = {
  key: 0,
  style: {
    "font-size": "12px"
  }
};
const _hoisted_5 = {
  key: 1
};
const _hoisted_6 = {
  key: 0,
  style: {
    "font-size": "12px"
  }
};
const _hoisted_7 = {
  key: 1
};
const _hoisted_8 = {
  key: 0,
  style: {
    "width": "100%",
    "padding": "12px",
    "box-sizing": "border-box",
    "display": "flex",
    "align-items": "center"
  }
};
const _hoisted_9 = {
  class: "order_confirm_btn"
};
const _hoisted_10 = {
  class: "order_confirm_price"
};
const _hoisted_11 = {
  key: 0,
  class: "unit"
};
const _hoisted_12 = {
  class: "number"
};
const _hoisted_13 = {
  key: 1,
  class: "number"
};
const _hoisted_14 = {
  class: "coupon_list"
};
const _hoisted_15 = {
  key: 0
};
const _hoisted_16 = {
  class: "coupon_left"
};
const _hoisted_17 = {
  class: "name"
};
const _hoisted_18 = {
  class: "name"
};
const _hoisted_19 = {
  class: "date"
};
const _hoisted_20 = {
  class: "date"
};
const _hoisted_21 = {
  key: 0,
  class: "date1"
};
const _hoisted_22 = {
  key: 1,
  class: "date1"
};
const _hoisted_23 = {
  class: "coupon_right"
};
const _hoisted_24 = {
  class: "price"
};
const _hoisted_25 = {
  class: "num"
};
const _hoisted_26 = ["onClick"];
const _hoisted_27 = {
  key: 1,
  class: "btn"
};
const _hoisted_28 = {
  key: 1,
  class: "noList"
};




const tableName = 'orders';
const formName = '订单提交';
//基础信息
// 返回

/* harmony default export */ var confirmvue_type_script_setup_true_lang_js = ({
  __name: 'confirm',
  setup(__props) {
    const moment = window.moment;
    const store = (0,vuex_esm_bundler/* useStore */.oR)();
    const context = (0,runtime_core_esm_bundler/* getCurrentInstance */.FN)()?.appContext.config.globalProperties;
    const router = (0,vue_router_esm_bundler/* useRouter */.tv)();
    const route = (0,vue_router_esm_bundler/* useRoute */.yj)();
    //基础信息
    const backClick = () => {
      history.back();
    };
    const list = (0,reactivity_esm_bundler/* ref */.iH)([]);
    const remark = (0,reactivity_esm_bundler/* ref */.iH)('');
    //付款类型
    const payType = (0,reactivity_esm_bundler/* ref */.iH)(1);
    //获取收货地址
    const addressIndex = (0,reactivity_esm_bundler/* ref */.iH)(-1);
    const addressList = (0,reactivity_esm_bundler/* ref */.iH)([]);
    const getAddressList = () => {
      context.$http.get('address/page?limit=99').then(res => {
        for (let x in res.data.data.list) {
          if (res.data.data.list[x].isdefault == '是') {
            addressIndex.value = Number(x);
          }
        }
        addressList.value = res.data.data.list;
      });
    };
    //新增收货地址
    const formModelRef = (0,reactivity_esm_bundler/* ref */.iH)(null);
    const addressAdd = () => {
      formModelRef.value.init(null, '新增收货地址');
    };
    const formModelChange = () => {
      getAddressList();
    };
    //统计总价
    const totalPrice = (0,runtime_core_esm_bundler/* computed */.Fl)(() => {
      let price = 0;
      list.value.forEach(item => {
        price += item.realPrice * item.buynumber;
      });
      if (coupon_selected.value.id) {
        price -= coupon_selected.value.discountAmount;
      }
      return Number(price).toFixed(2);
    });
    //获取订单id
    const createOrder = () => {
      return moment().format('YYYYMMDDHHmmssSSS') + Math.random().toString().slice(2, 5);
    };
    //正常支付
    const payClick = async () => {
      //是否选择收货地址
      if (addressIndex.value == -1) {
        context.$toolUtil.message('请选择收货地址', 'error');
        return false;
      }
      let orderNo = createOrder() + 1;
      let orders = [];
      for (let i in list.value) {
        let item = list.value[i];
        let res = await context.$http.get(`${item.tablename}/info/${item.goodid}`);
        let data = res.data.data;
        let orderid = createOrder();
        orders.push({
          orderid: orderid,
          tablename: item.tablename,
          userid: user.value.id,
          role: context.$toolUtil.storageGet('frontSessionTable'),
          goodid: item.goodid,
          goodname: item.goodname,
          shangjiazhanghao: item.shangjiazhanghao,
          picture: item.picture,
          buynumber: item.buynumber,
          discountprice: item.realPrice,
          discounttotal: Number(item.realPay.toFixed(2)),
          price: item.realPrice,
          total: Number(item.realPay.toFixed(2)),
          type: payType.value,
          //收货地址
          address: addressList.value[addressIndex.value].address,
          tel: addressList.value[addressIndex.value].phone,
          consignee: addressList.value[addressIndex.value].name,
          remark: remark.value,
          status: '未支付',
          orderNo: orderNo,
          goods: data
        });
      }
      if (coupon_selected.value.id) {
        orders.forEach(order => {
          order.couponNumber = coupon_selected.value.couponNumber;
          order.discountamount = coupon_selected.value.discountamount;
        });
        coupon_selected.value.status = '已使用';
        context.$http.post(`mycoupon/update`, coupon_selected.value);
      }
      //新增订单
      Promise.all(orders.map(order => {
        //批量下单，返回primise数组，等待所有请求都完成
        let orderData = JSON.parse(JSON.stringify(order));
        delete orderData.goods;
        return context.$http.post('orders/add', orderData);
      })).then(resArr => {
        //如果存在id。说明从购物车跳转,需要删除已下单的商品
        list.value.forEach(item => {
          if (item.id) {
            context.$http({
              url: 'cart/delete',
              method: 'post',
              data: [item.id]
            });
          }
        });
        let total = 0;
        orders.forEach(order => {
          total += Number(order.total);
        });
        //判断用户余额是否充足
        if (Number(user.value.money) < Number(total.toFixed(2))) {
          context.$toolUtil.message(`余额不足，请先充值`, 'error', () => {
            router.push(`/index/${context.$toolUtil.storageGet('frontSessionTable')}Center`);
          });
          return false;
        }
        //如果商品存在积分，则累加用户积分
        if (orders[0].goods.jf) {
          user.value.jf = parseInt(user.value.jf) + parseInt(total);
        }
        //减去用户余额
        user.value.money = (parseFloat(user.value.money) - parseFloat(total)).toFixed(2);
        context.$http.post(`${context.$toolUtil.storageGet('frontSessionTable')}/update`, user.value);
        orders.forEach(order => {
          //如果商品有库存 减去商品库存
          if (order.goods.hasOwnProperty('alllimittimes')) {
            order.goods.alllimittimes = order.goods.alllimittimes - order.buynumber;
            if (order.goods.alllimittimes == 0) {
              order.goods.isShelves = 0;
            }
          }
          context.$http.post(`${order.tablename}/update`, order.goods);
          //更新订单状态
          context.$http.get('orders/list', {
            params: {
              page: 1,
              limit: 1,
              orderid: order.orderid
            }
          }).then(res => {
            res.data.data.list[0].status = '已支付';
            context.$http.post('orders/update', res.data.data.list[0]);
          });
        });
        //下单完成，跳转订单
        context.$toolUtil.message('购买成功', 'success', () => {
          router.push('/index/ordersList');
        });
      });
    };

    //积分兑换
    const jfPayClick = () => {
      //是否选择收货地址
      if (addressIndex.value == -1) {
        context.$toolUtil.message('请选择收货地址', 'error');
        return false;
      }
      list.value.forEach(item => {
        context.$http({
          url: `${item.tablename}/info/${item.goodid}`,
          method: 'get'
        }).then(res => {
          //判断用户积分是否充足
          if (Number(user.value.jf) < Number(item.realPay.toFixed(2))) {
            context.$toolUtil.message(`积分不足，兑换失败`, 'error');
            return false;
          }
          var orderId = createOrder();
          var data = res.data.data;
          //添加订单
          let order = {
            orderid: orderId,
            tablename: item.tablename,
            userid: user.value.id,
            role: context?.$toolUtil.storageGet('frontSessionTable'),
            goodid: item.goodid,
            goodname: item.goodname,
            shangjiazhanghao: item.shangjiazhanghao,
            picture: item.picture,
            buynumber: item.buynumber,
            discountprice: item.realPrice,
            discounttotal: Number(item.realPay.toFixed(2)),
            price: item.realPrice,
            total: Number(item.realPay.toFixed(2)),
            type: payType.value,
            //收货地址
            address: addressList.value[addressIndex.value].address,
            tel: addressList.value[addressIndex.value].phone,
            consignee: addressList.value[addressIndex.value].name,
            remark: remark.value,
            status: '已支付'
          };
          //新增订单
          context.$http({
            url: 'orders/add',
            method: 'post',
            data: order
          }).then(obj1 => {
            //更新用户积分
            user.value.jf = parseInt(user.value.jf) - parseInt(item.realPay);
            context.$http({
              url: `${context.$toolUtil.storageGet('frontSessionTable')}/update`,
              method: 'post',
              data: user.value
            }).then(obj2 => {});
            //如果商品有库存 减去商品库存
            if (data.hasOwnProperty('alllimittimes')) {
              data.alllimittimes = data.alllimittimes - item.buynumber;
              if (data.alllimittimes == 0) {
                data.isShelves = 0;
              }
            }
            context.$http({
              url: `${item.tablename}/update`,
              method: 'post',
              data: data
            });
            //下单完成，跳转订单
            context.$toolUtil.message('兑换成功', 'success', () => {
              router.push('/index/ordersList');
            });
          });
        });
      });
    };
    //获取个人信息
    const user = (0,reactivity_esm_bundler/* ref */.iH)({});
    const couponVisible = (0,reactivity_esm_bundler/* ref */.iH)(false);
    const coupon_selected = (0,reactivity_esm_bundler/* ref */.iH)({});
    const couponList = (0,reactivity_esm_bundler/* ref */.iH)([]);
    const clearCoupon = () => {
      coupon_selected.value = {};
    };
    const o_priceTotal = (0,runtime_core_esm_bundler/* computed */.Fl)(() => {
      let total = 0;
      list.value.forEach(item => {
        total += item.price * item.buynumber;
      });
      return total;
    });
    const checkCondition = coupon => {
      if (coupon.shangjiazhanghao && list.value.find(item => item.shangjiazhanghao != coupon.shangjiazhanghao)) return false;
      if (o_priceTotal.value < coupon.fullAmount) return false;
      if (coupon.status == '可使用') return true;
    };
    const useCoupon = coupon => {
      coupon_selected.value = coupon;
      couponVisible.value = false;
      let quota = coupon.discountAmount;
      list.value.forEach((item, index) => {
        let d = 0;
        let t = item.price * item.buynumber;
        if (index < list.value.length - 1) {
          d = t / o_priceTotal.value * coupon.discountAmount;
          quota -= d;
        } else {
          //最后一个商品占用剩余优惠额度
          d = quota;
        }
        item.realPay = Number((t - d).toFixed(2));
      });
    };
    const changeCoupon = () => {
      couponVisible.value = true;
      getMyList();
    };
    const getMyList = () => {
      context.$http.get('mycoupon/page').then(res => {
        if (res.data && res.data.code == 0) {
          res.data.data.list.forEach(item => {
            if (moment() < moment(item.effectTime) || moment() > moment(item.expireTime)) {
              //当前时间<生效时间||当前时间>过期时间
              return false;
            }
          });
          couponList.value = res.data.data.list.filter(item => item.status == '可使用');
        }
      });
    };
    //初始化
    const init = () => {
      getAddressList();
      if (route.query.type) {
        payType.value = route.query.type;
      }
      store.dispatch('user/getSession').then(res => {
        user.value = res.data.data;
        list.value = JSON.parse(context.$toolUtil.storageGet('orders_good'));
        list.value.forEach(item => {
          item.realPrice = item.price;
          if (user.value.vip == '是' && typeof item.discountprice == 'number') {
            item.realPrice = item.discountprice;
          }
          item.realPay = Number(item.realPrice * item.buynumber);
        });
      });
    };
    init();
    return (_ctx, _cache) => {
      const _component_el_button = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-button");
      const _component_el_divider = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-divider");
      const _component_el_radio = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-radio");
      const _component_el_table_column = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-table-column");
      const _component_el_table = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-table");
      const _component_el_input = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-input");
      const _component_el_card = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-card");
      const _component_el_dialog = (0,runtime_core_esm_bundler/* resolveComponent */.up)("el-dialog");
      return (0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_1, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", {
        class: "section_title"
      }, [(0,runtime_core_esm_bundler/* createElementVNode */._)("span", null, (0,shared_esm_bundler/* toDisplayString */.zw)(formName))]), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_card, {
        style: {
          "width": "100%"
        }
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
          onClick: backClick
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[3] || (_cache[3] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("返回", -1)])),
          _: 1,
          __: [3]
        }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_divider, {
          "content-position": "center"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[4] || (_cache[4] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("地址", -1)])),
          _: 1,
          __: [4]
        }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_table, {
          stripe: false,
          data: addressList.value
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_table_column, {
            label: "选择",
            resizable: true,
            align: "center",
            "header-align": "center"
          }, {
            default: (0,runtime_core_esm_bundler/* withCtx */.w5)(scope => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_radio, {
              label: scope.$index,
              modelValue: addressIndex.value,
              "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => addressIndex.value = $event)
            }, {
              default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[5] || (_cache[5] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)(" ", -1)])),
              _: 2,
              __: [5]
            }, 1032, ["label", "modelValue"])]),
            _: 1
          }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_table_column, {
            label: "联系人",
            resizable: true,
            align: "center",
            "header-align": "center"
          }, {
            default: (0,runtime_core_esm_bundler/* withCtx */.w5)(scope => [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)((0,shared_esm_bundler/* toDisplayString */.zw)(scope.row.name), 1)]),
            _: 1
          }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_table_column, {
            label: "联系电话",
            resizable: true,
            align: "center",
            "header-align": "center"
          }, {
            default: (0,runtime_core_esm_bundler/* withCtx */.w5)(scope => [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)((0,shared_esm_bundler/* toDisplayString */.zw)(scope.row.phone), 1)]),
            _: 1
          }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_table_column, {
            label: "地址",
            resizable: true,
            align: "center",
            "header-align": "center"
          }, {
            default: (0,runtime_core_esm_bundler/* withCtx */.w5)(scope => [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)((0,shared_esm_bundler/* toDisplayString */.zw)(scope.row.address), 1)]),
            _: 1
          })]),
          _: 1
        }, 8, ["data"]), _cache[14] || (_cache[14] = (0,runtime_core_esm_bundler/* createElementVNode */._)("br", null, null, -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_2, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
          class: "addressAdd_btn",
          onClick: addressAdd,
          type: "success"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[6] || (_cache[6] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("新增地址", -1)])),
          _: 1,
          __: [6]
        })]), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_divider, {
          "content-position": "center"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[7] || (_cache[7] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("商品清单", -1)])),
          _: 1,
          __: [7]
        }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_table, {
          data: list.value,
          stripe: false
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_table_column, {
            label: "商品名称",
            resizable: true,
            align: "center",
            "header-align": "center"
          }, {
            default: (0,runtime_core_esm_bundler/* withCtx */.w5)(scope => [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)((0,shared_esm_bundler/* toDisplayString */.zw)(scope.row.goodname), 1)]),
            _: 1
          }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_table_column, {
            label: "商品图片",
            resizable: true,
            align: "center",
            "header-align": "center"
          }, {
            default: (0,runtime_core_esm_bundler/* withCtx */.w5)(scope => [(0,runtime_core_esm_bundler/* createElementVNode */._)("img", {
              src: scope.row.picture ? (scope.row.picture.startsWith('http') ? '' : _ctx.$config.url) + scope.row.picture : '',
              alt: "",
              style: {
                "width": "150px",
                "height": "150px"
              }
            }, null, 8, _hoisted_3)]),
            _: 1
          }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_table_column, {
            label: "价格",
            resizable: true,
            align: "center",
            "header-align": "center"
          }, {
            default: (0,runtime_core_esm_bundler/* withCtx */.w5)(scope => [payType.value != 2 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("span", _hoisted_4, "￥")) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), (0,runtime_core_esm_bundler/* createTextVNode */.Uk)((0,shared_esm_bundler/* toDisplayString */.zw)(scope.row.realPrice) + " ", 1), payType.value == 2 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("span", _hoisted_5, "积分")) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true)]),
            _: 1
          }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_table_column, {
            label: "数量",
            resizable: true,
            align: "center",
            "header-align": "center"
          }, {
            default: (0,runtime_core_esm_bundler/* withCtx */.w5)(scope => [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)((0,shared_esm_bundler/* toDisplayString */.zw)(scope.row.buynumber), 1)]),
            _: 1
          }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_table_column, {
            label: "总价",
            resizable: true,
            align: "center",
            "header-align": "center"
          }, {
            default: (0,runtime_core_esm_bundler/* withCtx */.w5)(scope => [payType.value != 2 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("span", _hoisted_6, "￥")) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), (0,runtime_core_esm_bundler/* createTextVNode */.Uk)((0,shared_esm_bundler/* toDisplayString */.zw)((scope.row.realPrice * scope.row.buynumber).toFixed(2)) + " ", 1), payType.value == 2 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("span", _hoisted_7, "积分")) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true)]),
            _: 1
          })]),
          _: 1
        }, 8, ["data"]), payType.value != 2 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_8, [_cache[9] || (_cache[9] = (0,runtime_core_esm_bundler/* createElementVNode */._)("span", {
          style: {
            "width": "80px",
            "font-size": "14px"
          }
        }, "优惠券：", -1)), !coupon_selected.value.id ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_button, {
          key: 0,
          onClick: changeCoupon
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[8] || (_cache[8] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("选择优惠券", -1)])),
          _: 1,
          __: [8]
        })) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), coupon_selected.value.id ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_button, {
          key: 1,
          type: "success",
          onClick: changeCoupon
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("满" + (0,shared_esm_bundler/* toDisplayString */.zw)(coupon_selected.value.fullAmount) + "减" + (0,shared_esm_bundler/* toDisplayString */.zw)(coupon_selected.value.discountAmount), 1)]),
          _: 1
        })) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true)])) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_divider, {
          "content-position": "center"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[10] || (_cache[10] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("备注", -1)])),
          _: 1,
          __: [10]
        }), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_input, {
          modelValue: remark.value,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => remark.value = $event),
          placeholder: "请输入备注",
          type: "textarea"
        }, null, 8, ["modelValue"]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_9, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_10, [_cache[11] || (_cache[11] = (0,runtime_core_esm_bundler/* createTextVNode */.Uk)(" 总价：", -1)), payType.value != 2 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("span", _hoisted_11, "￥")) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), (0,runtime_core_esm_bundler/* createElementVNode */._)("span", _hoisted_12, (0,shared_esm_bundler/* toDisplayString */.zw)(totalPrice.value), 1), payType.value == 2 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("span", _hoisted_13, "积分")) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true)]), payType.value != 2 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_button, {
          key: 0,
          class: "pay_btn",
          onClick: payClick,
          type: "success"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[12] || (_cache[12] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("余额支付", -1)])),
          _: 1,
          __: [12]
        })) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), payType.value == 2 ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createBlock */.j4)(_component_el_button, {
          key: 1,
          class: "jf_btn",
          onClick: jfPayClick,
          type: "success"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[13] || (_cache[13] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("积分兑换", -1)])),
          _: 1,
          __: [13]
        })) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true)])]),
        _: 1,
        __: [14]
      }), _cache[17] || (_cache[17] = (0,runtime_core_esm_bundler/* createElementVNode */._)("br", null, null, -1)), (0,runtime_core_esm_bundler/* createVNode */.Wm)((0,reactivity_esm_bundler/* unref */.SU)(formModel/* default */.Z), {
        ref_key: "formModelRef",
        ref: formModelRef,
        onFormModelChange: formModelChange
      }, null, 512), (0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_dialog, {
        title: "优惠券",
        modelValue: couponVisible.value,
        "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => couponVisible.value = $event),
        width: "85%"
      }, {
        default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_14, [coupon_selected.value.id ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_15, [(0,runtime_core_esm_bundler/* createVNode */.Wm)(_component_el_button, {
          onClick: clearCoupon,
          size: "mini"
        }, {
          default: (0,runtime_core_esm_bundler/* withCtx */.w5)(() => _cache[15] || (_cache[15] = [(0,runtime_core_esm_bundler/* createTextVNode */.Uk)("不使用优惠券", -1)])),
          _: 1,
          __: [15]
        })])) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true), ((0,runtime_core_esm_bundler/* openBlock */.wg)(true), (0,runtime_core_esm_bundler/* createElementBlock */.iD)(runtime_core_esm_bundler/* Fragment */.HY, null, (0,runtime_core_esm_bundler/* renderList */.Ko)(couponList.value, (item, index) => {
          return (0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", {
            class: (0,shared_esm_bundler/* normalizeClass */.C_)(["coupon", !checkCondition(item) ? 'coupons' : '']),
            key: index
          }, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_16, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_17, (0,shared_esm_bundler/* toDisplayString */.zw)(item.couponName), 1), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_18, "满" + (0,shared_esm_bundler/* toDisplayString */.zw)(item.fullAmount) + "减" + (0,shared_esm_bundler/* toDisplayString */.zw)(item.discountAmount), 1), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_19, (0,shared_esm_bundler/* toDisplayString */.zw)(item.effectTime) + "-" + (0,shared_esm_bundler/* toDisplayString */.zw)(item.expireTime), 1), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_20, (0,shared_esm_bundler/* toDisplayString */.zw)(item.remark), 1), item.shangjiazhanghao ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_21, "仅限 " + (0,shared_esm_bundler/* toDisplayString */.zw)(item.shangjiazhanghao) + " 商品使用", 1)) : ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_22, "全品类商品可使用"))]), (0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_23, [(0,runtime_core_esm_bundler/* createElementVNode */._)("div", _hoisted_24, [_cache[16] || (_cache[16] = (0,runtime_core_esm_bundler/* createTextVNode */.Uk)("￥", -1)), (0,runtime_core_esm_bundler/* createElementVNode */._)("span", _hoisted_25, (0,shared_esm_bundler/* toDisplayString */.zw)(item.discountAmount), 1)]), checkCondition(item) ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", {
            key: 0,
            class: "btn",
            onClick: $event => useCoupon(item)
          }, " 立即使用 ", 8, _hoisted_26)) : ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_27, " 不满条件 "))])], 2);
        }), 128)), !couponList.value.length ? ((0,runtime_core_esm_bundler/* openBlock */.wg)(), (0,runtime_core_esm_bundler/* createElementBlock */.iD)("div", _hoisted_28, " 暂无优惠券 ")) : (0,runtime_core_esm_bundler/* createCommentVNode */.kq)("", true)])]),
        _: 1
      }, 8, ["modelValue"])]);
    };
  }
});
;// CONCATENATED MODULE: ./src/views/pages/shop_order/confirm.vue?vue&type=script&setup=true&lang=js
 
;// CONCATENATED MODULE: ../../../../../../../node_modules_front/1/node_modules/mini-css-extract-plugin/dist/loader.js??clonedRuleSet-22.use[0]!../../../../../../../node_modules_front/1/node_modules/css-loader/dist/cjs.js??clonedRuleSet-22.use[1]!../../../../../../../node_modules_front/1/node_modules/vue-loader/dist/stylePostLoader.js!../../../../../../../node_modules_front/1/node_modules/postcss-loader/dist/cjs.js??clonedRuleSet-22.use[2]!../../../../../../../node_modules_front/1/node_modules/sass-loader/dist/cjs.js??clonedRuleSet-22.use[3]!../../../../../../../node_modules_front/1/node_modules/vue-loader/dist/index.js??ruleSet[0].use[0]!./src/views/pages/shop_order/confirm.vue?vue&type=style&index=0&id=31369786&lang=scss
// extracted by mini-css-extract-plugin

;// CONCATENATED MODULE: ./src/views/pages/shop_order/confirm.vue?vue&type=style&index=0&id=31369786&lang=scss

;// CONCATENATED MODULE: ./src/views/pages/shop_order/confirm.vue



;

const __exports__ = confirmvue_type_script_setup_true_lang_js;

/* harmony default export */ var shop_order_confirm = (__exports__);

/***/ })

}]);
//# sourceMappingURL=476.fd5e0998.js.map