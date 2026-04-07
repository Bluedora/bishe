package com.cl.entity.view;

import com.cl.entity.RechargeRecordEntity;

import com.baomidou.mybatisplus.annotations.TableName;
import java.math.BigDecimal;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.BeansException;

import java.io.Serializable;
import com.cl.utils.EncryptUtil;
 

/**
 * 充值记录
 * 后端返回视图实体辅助类   
 * （通常后端关联的表或者自定义的字段需要返回使用）
 * @author 
 * @email 
 * @date 2026-04-01 22:10:46
 */
@TableName("recharge_record")
public class RechargeRecordView  extends RechargeRecordEntity implements Serializable {
	private static final long serialVersionUID = 1L;

	public RechargeRecordView(){
	}
 
 	public RechargeRecordView(RechargeRecordEntity rechargeRecordEntity){
 	try {
			BeanUtils.copyProperties(this, rechargeRecordEntity);
		} catch (BeansException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
 		
	}



}
