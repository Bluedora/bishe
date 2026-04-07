package com.cl.dao;

import com.cl.entity.DiscusscategoryEntity;
import com.baomidou.mybatisplus.mapper.BaseMapper;
import java.util.List;
import java.util.Map;
import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.plugins.pagination.Pagination;

import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.DiscusscategoryView;


/**
 * category评论表
 * 
 * @author 
 * @email 
 * @date 2026-03-31 21:47:54
 */
public interface DiscusscategoryDao extends BaseMapper<DiscusscategoryEntity> {
	
	List<DiscusscategoryView> selectListView(@Param("ew") Wrapper<DiscusscategoryEntity> wrapper);

	List<DiscusscategoryView> selectListView(Pagination page,@Param("ew") Wrapper<DiscusscategoryEntity> wrapper);
	
	DiscusscategoryView selectView(@Param("ew") Wrapper<DiscusscategoryEntity> wrapper);


}
