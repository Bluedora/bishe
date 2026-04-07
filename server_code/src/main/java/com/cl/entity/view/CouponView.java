package com.cl.entity.view;

import com.cl.entity.CouponEntity;

import com.baomidou.mybatisplus.annotations.TableName;
import java.math.BigDecimal;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.BeansException;

import java.io.Serializable;
import com.cl.utils.EncryptUtil;
 

/**
 * 优惠券
 * 后端返回视图实体辅助类   
 * （通常后端关联的表或者自定义的字段需要返回使用）
 * @author 
 * @email 
 * @date 2026-04-01 22:10:46
 */
@TableName("coupon")
public class CouponView  extends CouponEntity implements Serializable {
	private static final long serialVersionUID = 1L;

	public CouponView(){
	}
 
 	public CouponView(CouponEntity couponEntity){
 	try {
			BeanUtils.copyProperties(this, couponEntity);
		} catch (BeansException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
 		
	}



}
