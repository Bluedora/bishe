# 数据容器文件

import scrapy

class SpiderItem(scrapy.Item):
    pass

class CategoryItem(scrapy.Item):
    # 菜名
    title = scrapy.Field()
    # 图片链接
    imgurl = scrapy.Field()
    # 材料
    cailiao = scrapy.Field()
    # 难度
    nandu = scrapy.Field()
    # 做法
    zuofa = scrapy.Field()
    # 风味
    fenwei = scrapy.Field()
    # 时长
    shichang = scrapy.Field()
    # 收藏人数
    substatus = scrapy.Field()
    # 点赞数
    dzs = scrapy.Field()

