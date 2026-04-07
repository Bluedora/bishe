package com.cl.service.impl;

import com.cl.config.HadoopConfig;
import com.cl.config.HiveConfig;
import com.cl.config.SparkConfig;
import com.cl.service.SHiveService;
import org.apache.commons.lang.StringUtils;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service("sHiveService")
public class SHiveServiceImpl implements SHiveService {


    /**
     * 处理值类型数据，包括上传到 HDFS、创建 Hive 外部表、执行分组统计等
     *
     * @param dataList     数据列表，每个数据项为一个映射
     * @param tableName    表名称
     * @param xColumnName  X 轴列名称
     * @param yColumnNames Y 轴列名称数组
     * @param timeType     时间类型
     * @throws Exception 如果操作失败，则抛出异常
     */
    @Override
    public void value(List<Map<String, Object>> dataList, String tableName, String xColumnName, String timeType, String... yColumnNames) throws Exception {
        // 写入原始数据到 HDFS
        HadoopConfig.uploadHdfs(dataList, "input", "value", tableName, xColumnName, String.join(",", yColumnNames), (StringUtils.isEmpty(timeType) || timeType.equals("无") ? "timeType" : timeType) + ".json");

        // 清洗数据
        // dataList = SparkConfig.datasetToMapList(SparkConfig.cleanData(dataList, xColumnName, yColumnNames));

        // 创建 Hive 外部表
        HiveConfig.createExternalTable(dataList, tableName, xColumnName, yColumnNames);

        // 执行分组统计并写入 HDFS
        List resultList = HiveConfig.executeQueryValue(tableName, xColumnName, yColumnNames);

        // 上传到 HDFS
        HadoopConfig.uploadHdfs(resultList, tableName, xColumnName, String.join(",", yColumnNames), (StringUtils.isEmpty(timeType) || timeType.equals("无") ? "timeType" : timeType) + ".json");

        // 写入本地文件系统
        HadoopConfig.writeLocal(resultList, "value", tableName, xColumnName, String.join(",", yColumnNames), StringUtils.isEmpty(timeType) || timeType.equals("无") ? "timeType" : timeType);
    }

    /**
     * 处理分组类型数据，包括上传到 HDFS、创建 Hive 外部表、执行分组统计等
     *
     * @param dataList    数据列表，每个数据项为一个映射
     * @param tableName   表名称
     * @param xColumnName X 轴列名称
     * @throws Exception 如果操作失败，则抛出异常
     */
    @Override
    public void group(List<Map<String, Object>> dataList, String tableName, String xColumnName) throws Exception {

        // 写入原始数据到 HDFS
        HadoopConfig.uploadHdfs(dataList, "input", "group", tableName, xColumnName ,"timeType.json");

        // 清洗数据
        // dataList = SparkConfig.datasetToMapList(SparkConfig.cleanData(dataList, xColumnName));

        // 创建 Hive 外部表
        HiveConfig.createExternalTable(dataList, tableName, xColumnName);

        // 执行分组统计并写入 HDFS
        List resultList = HiveConfig.executeQueryValue(tableName, xColumnName);

        // 上传到 HDFS
        HadoopConfig.uploadHdfs(resultList, tableName, xColumnName, "timeType.json");

        // 写入本地文件系统
        HadoopConfig.writeLocal(resultList, "group", tableName, xColumnName, "timeType");
    }

}
