package com.cl.service;


import java.util.List;
import java.util.Map;

public interface SHiveService {
    void value(List<Map<String, Object>> dataList, String tableName, String xColumnName, String timeType, String... yColumnNames) throws Exception;

    void group(List<Map<String, Object>> dataList, String tableName, String xColumnName) throws Exception;
}

