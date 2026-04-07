import {
	createRouter,
	createWebHashHistory
} from 'vue-router'
import login from '@/views/login.vue'
import index from '@/views/index.vue'
import HomeView from '@/views/HomeView.vue'
export const routes = [{
		path: '/login',
		name: 'login',
        meta: { title: '登录' },
		component: login
	},{
		path: '/',
		name: '首页',
        meta: { title: '首页' },
		component: index,
		children: [{
			path: '/',
			name: 'home',
			component: HomeView,
			meta: {
				affix: true,
                title: '首页'
			}
		}, {
			path: '/updatepassword',
			name: 'updatepassword',
            meta: { title: '修改密码' },
			component: () => import('../views/updatepassword.vue')
		}

		,{
			path: '/usersCenter',
			name: 'usersCenter',
            meta: { title: '管理员个人中心' },
			component: ()=>import('@/views/users/center')
		}
		,{
			path: '/shangjiaCenter',
			name: 'shangjiaCenter',
            meta: { title: '商家个人中心' },
			component: ()=>import('@/views/shangjia/center')
		}
		,{
			path: '/news',
			name: 'news',
            meta: { title: '商品资讯' },
			component: ()=>import('@/views/news/list')
		}
		,{
			path: '/address',
			name: 'address',
            meta: { title: '地址' },
			component: ()=>import('@/views/address/list')
		}
		,{
			path: '/coupon',
			name: 'coupon',
            meta: { title: '优惠券' },
			component: ()=>import('@/views/coupon/list')
		}
		,{
			path: '/shangpinxinxi',
			name: 'shangpinxinxi',
            meta: { title: '商品信息' },
			component: ()=>import('@/views/shangpinxinxi/list')
		}
		,{
			path: '/myCoupon',
			name: 'myCoupon',
            meta: { title: '我的优惠券' },
			component: ()=>import('@/views/myCoupon/list')
		}
		,{
			path: '/syslog',
			name: 'syslog',
            meta: { title: '操作日志' },
			component: ()=>import('@/views/syslog/list')
		}
		,{
			path: '/storeup',
			name: 'storeup',
            meta: { title: '我的收藏' },
			component: ()=>import('@/views/storeup/list')
		}
		,{
			path: '/users',
			name: 'users',
            meta: { title: '管理员' },
			component: ()=>import('@/views/users/list')
		}
		,{
			path: '/shangjia',
			name: 'shangjia',
            meta: { title: '商家' },
			component: ()=>import('@/views/shangjia/list')
		}
		,{
			path: '/rechargeRecord',
			name: 'rechargeRecord',
            meta: { title: '充值记录' },
			component: ()=>import('@/views/rechargeRecord/list')
		}
		,{
			path: '/chathelper',
			name: 'chathelper',
            meta: { title: '聊天助手' },
			component: ()=>import('@/views/chathelper/list')
		}
		,{
			path: '/yonghu',
			name: 'yonghu',
            meta: { title: '用户' },
			component: ()=>import('@/views/yonghu/list')
		}
		,{
			path: '/chat',
			name: 'chat',
            meta: { title: '客服聊天' },
			component: ()=>import('@/views/chat/list')
		}
		,{
			path: '/discussshangpinxinxi',
			name: 'discussshangpinxinxi',
            meta: { title: '商品信息评论-评论' },
			component: ()=>import('@/views/discussshangpinxinxi/list')
		}
		,{
			path: '/messages',
			name: 'messages',
            meta: { title: '留言板' },
			component: ()=>import('@/views/messages/list')
		}
		,{
			path: '/orders',
			name: 'orders',
            meta: { title: '订单管理' },
			component: ()=>import('@/views/orders/list')
		}
		,{
			path: '/config',
			name: 'config',
            meta: { title: '轮播图' },
			component: ()=>import('@/views/config/list')
		}
		,{
			path: '/shangpinleixing',
			name: 'shangpinleixing',
            meta: { title: '商品类型' },
			component: ()=>import('@/views/shangpinleixing/list')
		}
		]
	},
	{
		path: '/shangjiaRegister',
		name: 'shangjiaRegister',
        meta: { title: '商家注册' },
		component: ()=>import('@/views/shangjia/register')
	},
	{
	path: '/dashBoard',
	name: 'dashBoard',
	meta: { title: '看板' },
	component: () => import('../views/dashBoard.vue')
	},
]

const router = createRouter({
	history: createWebHashHistory(process.env.BASE_URL),
	routes
})

export default router
