package com.cl.entity.view;

import com.cl.entity.ChatMessageEntity;

import com.baomidou.mybatisplus.annotations.TableName;
import java.math.BigDecimal;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.BeansException;

import java.io.Serializable;
import com.cl.utils.EncryptUtil;
 

/**
 * 消息表
 * 后端返回视图实体辅助类   
 * （通常后端关联的表或者自定义的字段需要返回使用）
 * @author 
 * @email 
 * @date 2026-04-01 22:10:46
 */
@TableName("chat_message")
public class ChatMessageView  extends ChatMessageEntity implements Serializable {
	private static final long serialVersionUID = 1L;

	public ChatMessageView(){
	}
 
 	public ChatMessageView(ChatMessageEntity chatMessageEntity){
 	try {
			BeanUtils.copyProperties(this, chatMessageEntity);
		} catch (BeansException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
 		
	}



}
