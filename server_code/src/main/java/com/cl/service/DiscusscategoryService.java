package com.cl.service;

import com.baomidou.mybatisplus.mapper.Wrapper;
import com.baomidou.mybatisplus.service.IService;
import com.cl.utils.PageUtils;
import com.cl.entity.DiscusscategoryEntity;
import java.util.List;
import java.util.Map;
import org.apache.ibatis.annotations.Param;
import com.cl.entity.view.DiscusscategoryView;


/**
 * category评论表
 *
 * @author 
 * @email 
 * @date 2026-03-31 21:47:54
 */
public interface DiscusscategoryService extends IService<DiscusscategoryEntity> {

    PageUtils queryPage(Map<String, Object> params);
    
   	List<DiscusscategoryView> selectListView(Wrapper<DiscusscategoryEntity> wrapper);
   	
   	DiscusscategoryView selectView(@Param("ew") Wrapper<DiscusscategoryEntity> wrapper);
   	
   	PageUtils queryPage(Map<String, Object> params,Wrapper<DiscusscategoryEntity> wrapper);
   	
   
}

