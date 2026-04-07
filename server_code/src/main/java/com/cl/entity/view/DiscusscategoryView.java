package com.cl.entity.view;

import com.cl.entity.DiscusscategoryEntity;

import com.baomidou.mybatisplus.annotations.TableName;
import java.math.BigDecimal;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.BeansException;

import java.io.Serializable;
import com.cl.utils.EncryptUtil;
 

/**
 * category评论表
 * 后端返回视图实体辅助类   
 * （通常后端关联的表或者自定义的字段需要返回使用）
 * @author 
 * @email 
 * @date 2026-03-31 21:47:54
 */
@TableName("discusscategory")
public class DiscusscategoryView  extends DiscusscategoryEntity implements Serializable {
	private static final long serialVersionUID = 1L;

	public DiscusscategoryView(){
	}
 
 	public DiscusscategoryView(DiscusscategoryEntity discusscategoryEntity){
 	try {
			BeanUtils.copyProperties(this, discusscategoryEntity);
		} catch (BeansException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
 		
	}



}
