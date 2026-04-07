package com.cl.dao;

import com.cl.entity.CategoryEntity;
import com.baomidou.mybatisplus.mapper.BaseMapper;
import java.util.List;
import java.util.Map;
import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.plugins.pagination.Pagination;

import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.CategoryView;


/**
 * 菜单
 * 
 * @author 
 * @email 
 * @date 2026-04-01 22:10:47
 */
public interface CategoryDao extends BaseMapper<CategoryEntity> {
	
	List<CategoryView> selectListView(@Param("ew") Wrapper<CategoryEntity> wrapper);

	List<CategoryView> selectListView(Pagination page,@Param("ew") Wrapper<CategoryEntity> wrapper);
	
	CategoryView selectView(@Param("ew") Wrapper<CategoryEntity> wrapper);


}
