package com.cl.entity.view;

import com.cl.entity.ChatFriendEntity;

import com.baomidou.mybatisplus.annotations.TableName;
import java.math.BigDecimal;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.BeansException;

import java.io.Serializable;
import com.cl.utils.EncryptUtil;
 

/**
 * 好友表
 * 后端返回视图实体辅助类   
 * （通常后端关联的表或者自定义的字段需要返回使用）
 * @author 
 * @email 
 * @date 2026-04-01 22:10:46
 */
@TableName("chat_friend")
public class ChatFriendView  extends ChatFriendEntity implements Serializable {
	private static final long serialVersionUID = 1L;

	public ChatFriendView(){
	}
 
 	public ChatFriendView(ChatFriendEntity chatFriendEntity){
 	try {
			BeanUtils.copyProperties(this, chatFriendEntity);
		} catch (BeansException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
 		
	}


    private String content;
    
    private int notreadnum;

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public int getNotreadnum() {
        return notreadnum;
    }

    public void setNotreadnum(int notreadnum) {
        this.notreadnum = notreadnum;
    }

}
