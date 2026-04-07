package com.cl.controller;

import java.math.BigDecimal;
import java.text.SimpleDateFormat;
import java.text.ParseException;
import java.util.*;
import java.lang.*;
import java.math.*;
import java.util.stream.Collectors;
import javax.servlet.http.HttpServletRequest;
import java.io.IOException;

import com.cl.utils.*;
import org.apache.commons.lang3.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import com.baomidou.mybatisplus.mapper.EntityWrapper;
import com.baomidou.mybatisplus.mapper.Wrapper;
import com.cl.annotation.IgnoreAuth;
import com.cl.annotation.SysLog;

import com.cl.entity.CategoryEntity;
import com.cl.entity.view.CategoryView;

import com.cl.service.CategoryService;
import com.cl.service.TokenService;

/**
 * 菜单
 * 后端接口
 * @author 
 * @email 
 * @date 2026-04-01 22:10:47
 */
@RestController
@RequestMapping("/category")
public class CategoryController {
    @Autowired
    private CategoryService categoryService;









    /**
     * 后台列表
     */
    @RequestMapping("/page")
    public R page(@RequestParam Map<String, Object> params,CategoryEntity category,
                                                                                                                        HttpServletRequest request){
                                    EntityWrapper<CategoryEntity> ew = new EntityWrapper<CategoryEntity>();
                                                                                                                                                                                            
        
        
        PageUtils page = categoryService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, category), params), params));
        Map<String, String> deSens = new HashMap<>();
                                                                                                                                                                                                    //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(page,deSens);
        return R.ok().put("data", page);
    }







    /**
     * 前端列表
     */
	@IgnoreAuth
    @RequestMapping("/list")
    public R list(@RequestParam Map<String, Object> params,CategoryEntity category,
		HttpServletRequest request){
        EntityWrapper<CategoryEntity> ew = new EntityWrapper<CategoryEntity>();

		PageUtils page = categoryService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, category), params), params));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(page,deSens);
        return R.ok().put("data", page);
    }

	/**
     * 列表
     */
    @RequestMapping("/lists")
    public R list( CategoryEntity category){
       	EntityWrapper<CategoryEntity> ew = new EntityWrapper<CategoryEntity>();
      	ew.allEq(MPUtil.allEQMapPre( category, MPUtil.camelToSnake("category")));
        return R.ok().put("data", categoryService.selectListView(ew));
    }

	 /**
     * 查询
     */
    @RequestMapping("/query")
    public R query(CategoryEntity category){
        EntityWrapper< CategoryEntity> ew = new EntityWrapper< CategoryEntity>();
 		ew.allEq(MPUtil.allEQMapPre( category, MPUtil.camelToSnake("category")));
		CategoryView categoryView =  categoryService.selectView(ew);
		return R.ok("查询菜单成功").put("data", categoryView);
    }
	
    /**
     * 后端详情
     */
    @RequestMapping("/info/{id}")
    public R info(@PathVariable("id") Long id){
        CategoryEntity category = categoryService.selectById(id);
		category = categoryService.selectView(new EntityWrapper<CategoryEntity>().eq("id", id));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(category,deSens);
        return R.ok().put("data", category);
    }

    /**
     * 前端详情
     */
	@IgnoreAuth
    @RequestMapping("/detail/{id}")
    public R detail(@PathVariable("id") Long id){
        CategoryEntity category = categoryService.selectById(id);
		category = categoryService.selectView(new EntityWrapper<CategoryEntity>().eq("id", id));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(category,deSens);
        return R.ok().put("data", category);
    }
    



    /**
     * 后端保存
     */
    @RequestMapping("/save")
    @SysLog("新增菜单")
    public R save(@RequestBody CategoryEntity category, HttpServletRequest request){
    	//ValidatorUtils.validateEntity(category);
        categoryService.insert(category);
        return R.ok().put("data",category.getId());
    }
    
    /**
     * 前端保存
     */
    @SysLog("新增菜单")
    @RequestMapping("/add")
    public R add(@RequestBody CategoryEntity category, HttpServletRequest request){
    	//ValidatorUtils.validateEntity(category);
        categoryService.insert(category);
        return R.ok();
    }


    /**
     * 修改
     */
    @RequestMapping("/update")
    @Transactional
    @SysLog("修改菜单")
    public R update(@RequestBody CategoryEntity category, HttpServletRequest request){
        //ValidatorUtils.validateEntity(category);
        categoryService.updateById(category);//全部更新
        return R.ok();
    }



    

    /**
     * 删除
     */
    @RequestMapping("/delete")
    @SysLog("删除菜单")
    public R delete(@RequestBody Long[] ids){
        categoryService.deleteBatchIds(Arrays.asList(ids));
        return R.ok();
    }

    	








}
