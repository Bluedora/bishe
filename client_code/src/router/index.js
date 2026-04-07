import { createRouter, createWebHashHistory } from 'vue-router'
import index from '../views'
import home from '../views/pages/home.vue'

const routes = [{
		path: '/',
		redirect: '/index/home'
	},
	{
		path: '/index',
		component: index,
		children: [{
			path: 'home',
			component: home
		}
		, {
			path: 'newsList',
			component: ()=>import('@/views/pages/news/list')
		}
		, {
			path: 'syslogList',
			component: ()=>import('@/views/pages/syslog/list')
		}, {
			path: 'syslogDetail',
			component: ()=>import('@/views/pages/syslog/formModel')
		}, {
			path: 'syslogAdd',
			component: ()=>import('@/views/pages/syslog/formAdd')
		}
		, {
			path: 'shangpinleixingList',
			component: ()=>import('@/views/pages/shangpinleixing/list')
		}, {
			path: 'shangpinleixingDetail',
			component: ()=>import('@/views/pages/shangpinleixing/formModel')
		}, {
			path: 'shangpinleixingAdd',
			component: ()=>import('@/views/pages/shangpinleixing/formAdd')
		}
		, {
			path: 'shangpinxinxiList',
			component: ()=>import('@/views/pages/shangpinxinxi/list')
		}, {
			path: 'shangpinxinxiDetail',
			component: ()=>import('@/views/pages/shangpinxinxi/formModel')
		}, {
			path: 'shangpinxinxiAdd',
			component: ()=>import('@/views/pages/shangpinxinxi/formAdd')
		}
        , {
            path: 'storeupList',
            component: ()=>import('@/views/pages/storeup/list')
        }
		, {
			path: 'cartList',
			component: ()=>import('@/views/pages/shop_order/cart')
		}
		, {
			path: 'addressList',
			component: ()=>import('@/views/pages/shop_address/list')
		}
		, {
			path: 'yonghuList',
			component: ()=>import('@/views/pages/yonghu/list')
		}, {
			path: 'yonghuDetail',
			component: ()=>import('@/views/pages/yonghu/formModel')
		}, {
			path: 'yonghuAdd',
			component: ()=>import('@/views/pages/yonghu/formAdd')
		}
		, {
			path: 'yonghuCenter',
			component: ()=>import('@/views/pages/yonghu/center')
		}
		, {
			path: 'shangjiaList',
			component: ()=>import('@/views/pages/shangjia/list')
		}, {
			path: 'shangjiaDetail',
			component: ()=>import('@/views/pages/shangjia/formModel')
		}, {
			path: 'shangjiaAdd',
			component: ()=>import('@/views/pages/shangjia/formAdd')
		}
		, {
			path: 'rechargeRecordList',
			component: ()=>import('@/views/pages/rechargeRecord/list')
		}, {
			path: 'rechargeRecordDetail',
			component: ()=>import('@/views/pages/rechargeRecord/formModel')
		}, {
			path: 'rechargeRecordAdd',
			component: ()=>import('@/views/pages/rechargeRecord/formAdd')
		}
		, {
			path: 'chatMessageList',
			component: ()=>import('@/views/pages/chatMessage/list')
		}, {
			path: 'chatMessageDetail',
			component: ()=>import('@/views/pages/chatMessage/formModel')
		}, {
			path: 'chatMessageAdd',
			component: ()=>import('@/views/pages/chatMessage/formAdd')
		}
		, {
			path: 'chatFriendList',
			component: ()=>import('@/views/pages/chatFriend/list')
		}, {
			path: 'chatFriendDetail',
			component: ()=>import('@/views/pages/chatFriend/formModel')
		}, {
			path: 'chatFriendAdd',
			component: ()=>import('@/views/pages/chatFriend/formAdd')
		}
		, {
			path: 'couponList',
			component: ()=>import('@/views/pages/coupon/list')
		}, {
			path: 'couponDetail',
			component: ()=>import('@/views/pages/coupon/formModel')
		}, {
			path: 'couponAdd',
			component: ()=>import('@/views/pages/coupon/formAdd')
		}
		, {
			path: 'myCouponList',
			component: ()=>import('@/views/pages/myCoupon/list')
		}, {
			path: 'myCouponDetail',
			component: ()=>import('@/views/pages/myCoupon/formModel')
		}, {
			path: 'myCouponAdd',
			component: ()=>import('@/views/pages/myCoupon/formAdd')
		}
		, {
			path: 'chathelperList',
			component: ()=>import('@/views/pages/chathelper/list')
		}, {
			path: 'chathelperDetail',
			component: ()=>import('@/views/pages/chathelper/formModel')
		}, {
			path: 'chathelperAdd',
			component: ()=>import('@/views/pages/chathelper/formAdd')
		}
		, {
			path: 'messagesList',
			component: ()=>import('@/views/pages/messages/list')
		}
		, {
			path: 'categoryList',
			component: ()=>import('@/views/pages/category/list')
		}, {
			path: 'categoryDetail',
			component: ()=>import('@/views/pages/category/formModel')
		}, {
			path: 'categoryAdd',
			component: ()=>import('@/views/pages/category/formAdd')
		}
		, {
			path: 'order_confirm',
			component: ()=>import('@/views/pages/shop_order/confirm')
		}
		, {
			path: 'ordersList',
			component: ()=>import('@/views/pages/shop_order/list')
		}
		]
	},
	{
		path: '/login',
		component: ()=>import('../views/pages/login.vue')
	}
	,{
		path: '/yonghuRegister',
		component: ()=>import('@/views/pages/yonghu/register')
	}
	,{
		path: '/forget',
		name: 'forget',
		component: () => import('../views/pages/forget.vue')
	}
]

const router = createRouter({
  history: createWebHashHistory(process.env.BASE_URL),
  routes
})
// 全局后置钩子，路由跳转后执行
router.afterEach(() => {
    // 滚动到顶部
    window.scrollTo(0, 0)
})

export default router
