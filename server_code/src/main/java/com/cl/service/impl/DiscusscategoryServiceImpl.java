package com.cl.service.impl;

import org.springframework.stereotype.Service;
import java.util.Map;
import java.util.List;

import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.mapper.EntityWrapper;
import com.baomidou.mybatisplus.plugins.Page;
import com.baomidou.mybatisplus.service.impl.ServiceImpl;
import com.cl.utils.PageUtils;
import com.cl.utils.Query;


import com.cl.dao.DiscusscategoryDao;
import com.cl.entity.DiscusscategoryEntity;
import com.cl.service.DiscusscategoryService;
import com.cl.entity.view.DiscusscategoryView;

@Service("discusscategoryService")
public class DiscusscategoryServiceImpl extends ServiceImpl<DiscusscategoryDao, DiscusscategoryEntity> implements DiscusscategoryService {

    	
    @Override
    public PageUtils queryPage(Map<String, Object> params) {
        Page<DiscusscategoryEntity> page = this.selectPage(
                new Query<DiscusscategoryEntity>(params).getPage(),
                new EntityWrapper<DiscusscategoryEntity>()
        );
        return new PageUtils(page);
    }
    
    @Override
	public PageUtils queryPage(Map<String, Object> params, Wrapper<DiscusscategoryEntity> wrapper) {
		  Page<DiscusscategoryView> page =new Query<DiscusscategoryView>(params).getPage();
	        page.setRecords(baseMapper.selectListView(page,wrapper));
	    	PageUtils pageUtil = new PageUtils(page);
	    	return pageUtil;
 	}
    
	@Override
	public List<DiscusscategoryView> selectListView(Wrapper<DiscusscategoryEntity> wrapper) {
		return baseMapper.selectListView(wrapper);
	}

	@Override
	public DiscusscategoryView selectView(Wrapper<DiscusscategoryEntity> wrapper) {
		return baseMapper.selectView(wrapper);
	}
	
	


}
