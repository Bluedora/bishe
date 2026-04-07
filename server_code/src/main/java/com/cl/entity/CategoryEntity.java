package com.cl.entity;

import com.baomidou.mybatisplus.annotations.TableId;
import com.baomidou.mybatisplus.annotations.TableName;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotEmpty;
import javax.validation.constraints.NotNull;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import java.io.Serializable;
import java.util.Date;
import java.util.List;

import org.springframework.beans.BeanUtils;
import org.springframework.beans.BeansException;
import org.springframework.format.annotation.DateTimeFormat;
import com.fasterxml.jackson.annotation.JsonFormat;
import com.baomidou.mybatisplus.annotations.TableField;
import com.baomidou.mybatisplus.enums.FieldFill;
import com.baomidou.mybatisplus.enums.IdType;


/**
 * 菜单
 * 数据库通用操作实体类（普通增删改查）
 * @author 
 * @email 
 * @date 2026-04-01 22:10:47
 */
@TableName("category")
public class CategoryEntity<T> implements Serializable {
	private static final long serialVersionUID = 1L;


	public CategoryEntity() {
		
	}
	
	public CategoryEntity(T t) {
		try {
			BeanUtils.copyProperties(this, t);
		} catch (BeansException e) {
			// TODO Auto-generated catch block
			e.printStackTrace();
		}
	}
	
	/**
	 * 主键id
	 */
	@TableId(type = IdType.AUTO)
	private Long id;
	/**
	 * 菜名
	 */
					
	private String title;
	
	/**
	 * 图片链接
	 */
					
	private String imgurl;
	
	/**
	 * 材料
	 */
					
	private String cailiao;
	
	/**
	 * 难度
	 */
					
	private String nandu;
	
	/**
	 * 做法
	 */
					
	private String zuofa;
	
	/**
	 * 风味
	 */
					
	private String fenwei;
	
	/**
	 * 时长
	 */
					
	private String shichang;
	
	/**
	 * 收藏人数
	 */
					
	private Integer substatus;
	
	/**
	 * 点赞数
	 */
					
	private Integer dzs;
	

	@JsonFormat(locale="zh", timezone="GMT+8", pattern="yyyy-MM-dd HH:mm:ss")
	@DateTimeFormat
	private Date addtime;

	public Date getAddtime() {
		return addtime;
	}
	public void setAddtime(Date addtime) {
		this.addtime = addtime;
	}
	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}
	/**
	 * 设置：菜名
	 */
	public void setTitle(String title) {
		this.title = title;
	}
	/**
	 * 获取：菜名
	 */
	public String getTitle() {
		return title;
	}
	/**
	 * 设置：图片链接
	 */
	public void setImgurl(String imgurl) {
		this.imgurl = imgurl;
	}
	/**
	 * 获取：图片链接
	 */
	public String getImgurl() {
		return imgurl;
	}
	/**
	 * 设置：材料
	 */
	public void setCailiao(String cailiao) {
		this.cailiao = cailiao;
	}
	/**
	 * 获取：材料
	 */
	public String getCailiao() {
		return cailiao;
	}
	/**
	 * 设置：难度
	 */
	public void setNandu(String nandu) {
		this.nandu = nandu;
	}
	/**
	 * 获取：难度
	 */
	public String getNandu() {
		return nandu;
	}
	/**
	 * 设置：做法
	 */
	public void setZuofa(String zuofa) {
		this.zuofa = zuofa;
	}
	/**
	 * 获取：做法
	 */
	public String getZuofa() {
		return zuofa;
	}
	/**
	 * 设置：风味
	 */
	public void setFenwei(String fenwei) {
		this.fenwei = fenwei;
	}
	/**
	 * 获取：风味
	 */
	public String getFenwei() {
		return fenwei;
	}
	/**
	 * 设置：时长
	 */
	public void setShichang(String shichang) {
		this.shichang = shichang;
	}
	/**
	 * 获取：时长
	 */
	public String getShichang() {
		return shichang;
	}
	/**
	 * 设置：收藏人数
	 */
	public void setSubstatus(Integer substatus) {
		this.substatus = substatus;
	}
	/**
	 * 获取：收藏人数
	 */
	public Integer getSubstatus() {
		return substatus;
	}
	/**
	 * 设置：点赞数
	 */
	public void setDzs(Integer dzs) {
		this.dzs = dzs;
	}
	/**
	 * 获取：点赞数
	 */
	public Integer getDzs() {
		return dzs;
	}

}
