package com.cl.controller;

import com.cl.annotation.IgnoreAuth;
import org.springframework.beans.factory.annotation.Autowired;
import com.baomidou.mybatisplus.mapper.EntityWrapper;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import javax.servlet.http.HttpServletRequest;
import com.cl.service.ShangpinxinxiService;
import com.cl.entity.ShangpinxinxiEntity;
import com.cl.service.OrdersService;
import com.cl.entity.OrdersEntity;
import com.cl.service.YonghuService;
import com.cl.entity.YonghuEntity;
import com.cl.service.SHiveService;
import com.cl.utils.R;
import java.util.Collections;
import java.util.List;

@RestController
@RequestMapping("/shive")
public class SHiveController {
    @Autowired
    private ShangpinxinxiService shangpinxinxiService;
    @Autowired
    private OrdersService ordersService;
    @Autowired
    private YonghuService yonghuService;

    @Autowired
    private SHiveService sHiveService;

    @IgnoreAuth
    @RequestMapping("/analyze")
    public R analyze(HttpServletRequest request) throws Exception {
        value(request);
        valueMul(request);
        group(request);
        return R.ok();
    }

    /**
    * （按值统计）
    */
    private void value(HttpServletRequest request) throws Exception {

        for (int i = 0; i < ",shangpinmingcheng,shangpinmingcheng".split(",").length; i++) {
            String xColumn = ",shangpinmingcheng,shangpinmingcheng".split(",")[i];
            if ("".equals(xColumn)) {
                continue;
            }
            String[] timeTypes = "".trim().split(",");
            String[] yColumns = ",price,storeup_number".trim().split(",");
            String timeType = (i < timeTypes.length && timeTypes[i] != "" && !timeTypes[i].equals("无")) ? timeTypes[i] : "timeType";
            String where = "";
            EntityWrapper<ShangpinxinxiEntity> ew = new EntityWrapper<ShangpinxinxiEntity>();
            ew.setSqlSelect(xColumn, yColumns[i]);
            ew.isNotNull(xColumn).ne(xColumn, "");
            ew.isNotNull(yColumns[i]).ne(yColumns[i], "");
                String tableName = request.getSession().getAttribute("tableName").toString();
            if (tableName.equals("shangjia")) {
                ew.eq("shangjiazhanghao" , (String) request.getSession().getAttribute("username"));
            }
            sHiveService.value(shangpinxinxiService.selectMaps(ew),"shangpinxinxi", xColumn, timeType,  yColumns[i]);
        }

        for (int i = 0; i < ",goodname".split(",").length; i++) {
            String xColumn = ",goodname".split(",")[i];
            if ("".equals(xColumn)) {
                continue;
            }
            String[] timeTypes = "".trim().split(",");
            String[] yColumns = ",total".trim().split(",");
            String timeType = (i < timeTypes.length && timeTypes[i] != "" && !timeTypes[i].equals("无")) ? timeTypes[i] : "timeType";
            String where = "";
            EntityWrapper<OrdersEntity> ew = new EntityWrapper<OrdersEntity>();
            ew.setSqlSelect(xColumn, yColumns[i]);
            ew.isNotNull(xColumn).ne(xColumn, "");
            ew.isNotNull(yColumns[i]).ne(yColumns[i], "");
                String tableName = request.getSession().getAttribute("tableName").toString();
            if (tableName.equals("shangjia")) {
                ew.eq("shangjiazhanghao" , (String) request.getSession().getAttribute("username"));
            }
                ew.in("status" , new String[]{"已支付" , "已发货" , "已完成"}).ne("type" , 2);
            sHiveService.value(ordersService.selectMaps(ew),"orders", xColumn, timeType,  yColumns[i]);
        }

    }

    /**
     * （按值统计(多)）
     */
    private void valueMul(HttpServletRequest request) throws Exception {



    }

    /**
     * （按类统计）
     */
    private void group(HttpServletRequest request) throws Exception {
        sHiveService.group(shangpinxinxiService.selectMaps(new EntityWrapper<ShangpinxinxiEntity>().setSqlSelect("shangpinleixing").isNotNull("shangpinleixing").ne("shangpinleixing", "")), "shangpinxinxi", "shangpinleixing");
        sHiveService.group(yonghuService.selectMaps(new EntityWrapper<YonghuEntity>().setSqlSelect("xingbie").isNotNull("xingbie").ne("xingbie", "")), "yonghu", "xingbie");
    }

}
