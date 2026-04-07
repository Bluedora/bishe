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

import com.cl.entity.DiscusscategoryEntity;
import com.cl.entity.view.DiscusscategoryView;

import com.cl.service.DiscusscategoryService;
import com.cl.service.TokenService;

/**
 * category评论表
 * 后端接口
 * @author 
 * @email 
 * @date 2026-03-31 21:47:54
 */
@RestController
@RequestMapping("/discusscategory")
public class DiscusscategoryController {
    @Autowired
    private DiscusscategoryService discusscategoryService;









    /**
     * 后台列表
     */
    @RequestMapping("/page")
    public R page(@RequestParam Map<String, Object> params,DiscusscategoryEntity discusscategory,
                                                                                                                                                                                        HttpServletRequest request){
                                    EntityWrapper<DiscusscategoryEntity> ew = new EntityWrapper<DiscusscategoryEntity>();
                                                                                                                                                                                                                                                                                            
        
        
        PageUtils page = discusscategoryService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, discusscategory), params), params));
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
    public R list(@RequestParam Map<String, Object> params,DiscusscategoryEntity discusscategory,
		HttpServletRequest request){
        EntityWrapper<DiscusscategoryEntity> ew = new EntityWrapper<DiscusscategoryEntity>();

		PageUtils page = discusscategoryService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, discusscategory), params), params));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(page,deSens);
        return R.ok().put("data", page);
    }

	/**
     * 列表
     */
    @RequestMapping("/lists")
    public R list( DiscusscategoryEntity discusscategory){
       	EntityWrapper<DiscusscategoryEntity> ew = new EntityWrapper<DiscusscategoryEntity>();
      	ew.allEq(MPUtil.allEQMapPre( discusscategory, MPUtil.camelToSnake("discusscategory")));
        return R.ok().put("data", discusscategoryService.selectListView(ew));
    }

	 /**
     * 查询
     */
    @RequestMapping("/query")
    public R query(DiscusscategoryEntity discusscategory){
        EntityWrapper< DiscusscategoryEntity> ew = new EntityWrapper< DiscusscategoryEntity>();
 		ew.allEq(MPUtil.allEQMapPre( discusscategory, MPUtil.camelToSnake("discusscategory")));
		DiscusscategoryView discusscategoryView =  discusscategoryService.selectView(ew);
		return R.ok("查询category评论表成功").put("data", discusscategoryView);
    }
	
    /**
     * 后端详情
     */
    @RequestMapping("/info/{id}")
    public R info(@PathVariable("id") Long id){
        DiscusscategoryEntity discusscategory = discusscategoryService.selectById(id);
		discusscategory = discusscategoryService.selectView(new EntityWrapper<DiscusscategoryEntity>().eq("id", id));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(discusscategory,deSens);
        return R.ok().put("data", discusscategory);
    }

    /**
     * 前端详情
     */
	@IgnoreAuth
    @RequestMapping("/detail/{id}")
    public R detail(@PathVariable("id") Long id){
        DiscusscategoryEntity discusscategory = discusscategoryService.selectById(id);
		discusscategory = discusscategoryService.selectView(new EntityWrapper<DiscusscategoryEntity>().eq("id", id));
        Map<String, String> deSens = new HashMap<>();
        //给需要脱敏的字段脱敏
        DeSensUtil.desensitize(discusscategory,deSens);
        return R.ok().put("data", discusscategory);
    }
    



    /**
     * 后端保存
     */
    @RequestMapping("/save")
    @SysLog("新增category评论表")
    public R save(@RequestBody DiscusscategoryEntity discusscategory, HttpServletRequest request){
    	//ValidatorUtils.validateEntity(discusscategory);
        discusscategoryService.insert(discusscategory);
        return R.ok().put("data",discusscategory.getId());
    }
    
    /**
     * 前端保存
     */
    @SysLog("新增category评论表")
    @RequestMapping("/add")
    public R add(@RequestBody DiscusscategoryEntity discusscategory, HttpServletRequest request){
    	//ValidatorUtils.validateEntity(discusscategory);
        discusscategoryService.insert(discusscategory);
        return R.ok();
    }
     /**
     * 获取用户密保
     */
    @RequestMapping("/security")
    @IgnoreAuth
    public R security(@RequestParam String username){
        DiscusscategoryEntity discusscategory = discusscategoryService.selectOne(new EntityWrapper<DiscusscategoryEntity>().eq("", username));
        return R.ok().put("data", discusscategory);
    }


    /**
     * 修改
     */
    @RequestMapping("/update")
    @Transactional
    @IgnoreAuth
    public R update(@RequestBody DiscusscategoryEntity discusscategory, HttpServletRequest request){
        //ValidatorUtils.validateEntity(discusscategory);
        discusscategoryService.updateById(discusscategory);//全部更新
        return R.ok();
    }



    

    /**
     * 删除
     */
    @RequestMapping("/delete")
    @SysLog("删除category评论表")
    public R delete(@RequestBody Long[] ids){
        discusscategoryService.deleteBatchIds(Arrays.asList(ids));
        return R.ok();
    }

    	
	/**
     * 前端智能排序
     */
	@IgnoreAuth
    @RequestMapping("/autoSort")
    public R autoSort(@RequestParam Map<String, Object> params,DiscusscategoryEntity discusscategory, HttpServletRequest request,String pre){
        EntityWrapper<DiscusscategoryEntity> ew = new EntityWrapper<DiscusscategoryEntity>();
        Map<String, Object> newMap = new HashMap<String, Object>();
        Map<String, Object> param = new HashMap<String, Object>();
		Iterator<Map.Entry<String, Object>> it = param.entrySet().iterator();
		while (it.hasNext()) {
			Map.Entry<String, Object> entry = it.next();
			String key = entry.getKey();
			String newKey = entry.getKey();
			if (pre.endsWith(".")) {
				newMap.put(pre + newKey, entry.getValue());
			} else if (StringUtils.isEmpty(pre)) {
				newMap.put(newKey, entry.getValue());
			} else {
				newMap.put(pre + "." + newKey, entry.getValue());
			}
		}
		params.put("sort", "clicktime");
        params.put("order", "desc");
		PageUtils page = discusscategoryService.queryPage(params, MPUtil.sort(MPUtil.between(MPUtil.likeOrEq(ew, discusscategory), params), params));
        return R.ok().put("data", page);
    }








}
