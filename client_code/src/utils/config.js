const config = {
    get() {
        return {
            url : process.env.VUE_APP_BASE_API_URL + process.env.VUE_APP_BASE_API + '/',
            name: process.env.VUE_APP_BASE_API,
			menuList:[
				{
					name: '留言板管理',
					icon: '',
					child:[
						{
							name:'留言板',
                            url:'/index/messagesList'

						},
					]
				},

				{
					name: '新闻资讯管理',
					icon: '',
					child:[
						{
							name:'商品资讯',
                            url:'/index/newsList'

						},
					]
				},

				{
					name: '商品信息管理',
					icon: '',
					child:[
						{
							name:'商品信息',
                            url:'/index/shangpinxinxiList'

						},
					]
				},

			]
        }
    },
    getProjectName(){
        return {
            projectName: `基于SpringBoot的个性化营养感知订餐系统的设计与实现`
        } 
    }
}
export default config
