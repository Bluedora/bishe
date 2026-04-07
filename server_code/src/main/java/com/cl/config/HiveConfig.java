package com.cl.config;

import org.apache.commons.lang3.StringUtils;

import java.sql.*;
import java.util.*;
import java.util.Date;

public class HiveConfig {

    // 提取数据库连接信息到配置文件或常量类中
    private static final String JDBC_URL = "jdbc:hive2://localhost:10000/default";
    private static final String USER = System.getProperty("user.name");

    private static final String PASSWORD = "123456";


    /**
     * 根据xColumnName和yColumnNames创建外部表，并插入数据
     *
     * @param dataList     原始数据列表
     * @param tableName    表名
     * @param xColumnName  X轴列名
     * @param yColumnNames Y轴列名数组
     * @throws SQLException           如果 SQL 执行失败
     * @throws ClassNotFoundException 如果驱动加载失败
     */
    public static void createExternalTable(List<Map<String, Object>> dataList, String tableName, String xColumnName, String... yColumnNames) throws SQLException, ClassNotFoundException {
        // 参数校验
        if (dataList == null || dataList.isEmpty()) {
            throw new IllegalArgumentException("dataList不能为空");
        }
        if (StringUtils.isBlank(tableName)) {
            throw new IllegalArgumentException("tableName不能为空");
        }
        if (StringUtils.isBlank(xColumnName)) {
            throw new IllegalArgumentException("xColumnName不能为空");
        }

        // 定义硬编码的SQL片段为常量
        final String CREATE_EXTERNAL_TABLE_TEMPLATE = "CREATE EXTERNAL TABLE IF NOT EXISTS %s (%s) LOCATION '%s'";

        // 构建SQL语句
        StringBuilder columnDefinitions = new StringBuilder();
        columnDefinitions.append(validateColumnName(xColumnName)).append(" STRING");
        for (String yColumnName : yColumnNames) {
            if (StringUtils.isBlank(yColumnName)) {
                continue; // 跳过空的Y轴列名
            }
            String columnType = determineColumnType(dataList, yColumnName);
            columnDefinitions.append(", ").append(validateColumnName(yColumnName)).append(" ").append(columnType);
        }

        // 添加存储路径
        String tableLocation = "/user/hive/warehouse/" + tableName;
        String sql = String.format(CREATE_EXTERNAL_TABLE_TEMPLATE, validateTableName(tableName), columnDefinitions, tableLocation);

        try (Connection conn = getConnection(); Statement stmt = conn.createStatement()) {
            HadoopConfig.deletePath(tableLocation);
            System.out.println("Dropping table if exists: " + tableName);
            stmt.execute("DROP TABLE IF EXISTS " + tableName);
            System.out.println("Creating table: " + sql);
            stmt.execute(sql);
            System.out.println("Inserting data into table: " + tableName);
            insertDataIntoTable(conn, dataList, tableName, xColumnName, yColumnNames);
        } catch (Exception e) {
            // 增强异常日志，包含完整的SQL语句
            throw new SQLException(String.format("创建外部表失败: 表名=%s, SQL=%s, 错误信息=%s", tableName, sql, e.getMessage()), e);
        }
    }

    /**
     * 插入数据到表中
     *
     * @param conn         数据库连接
     * @param dataList     原始数据列表
     * @param tableName    表名
     * @param xColumnName  X轴列名
     * @param yColumnNames Y轴列名数组
     * @throws SQLException 如果 SQL 执行失败
     */
    private static void insertDataIntoTable(Connection conn, List<Map<String, Object>> dataList, String tableName, String xColumnName, String... yColumnNames) throws SQLException {
        StringBuilder insertColumns = new StringBuilder();
        insertColumns.append(validateColumnName(xColumnName));
        for (String yColumnName : yColumnNames) {
            if (StringUtils.isBlank(yColumnName)) {
                continue; // 跳过空列名
            }
            insertColumns.append(", ").append(validateColumnName(yColumnName));
        }

        StringBuilder valuesClause = new StringBuilder();
        int columnCount = yColumnNames.length + 1; // 包含x轴列
        for (int i = 0; i < dataList.size(); i++) {
            if (i > 0) valuesClause.append(",");
            valuesClause.append("(");
            for (int j = 0; j < columnCount; j++) {
                if (j > 0) valuesClause.append(", ?");
                else valuesClause.append("?");
            }
            valuesClause.append(")");
        }

        String sql = String.format("INSERT INTO %s (%s) VALUES %s", validateTableName(tableName), insertColumns, valuesClause);

        try (PreparedStatement pstmt = conn.prepareStatement(sql)) {
            int index = 1;
            for (Map<String, Object> data : dataList) {
                pstmt.setString(index++, (String) data.get(xColumnName));
                for (String yColumnName : yColumnNames) {
                    if (StringUtils.isBlank(yColumnName)) {
                        continue; // 跳过空列名
                    }
                    Object value = data.get(yColumnName);
                    if (value instanceof Number) {
                        pstmt.setDouble(index++, ((Number) value).doubleValue());
                    } else {
                        pstmt.setString(index++, value == null ? null : value.toString());
                    }
                }
            }
            pstmt.executeUpdate(); // 一次性执行所有数据插入
        }
    }

    /**
     * 确定列的数据类型
     *
     * @param dataList   原始数据列表
     * @param columnName 列名
     * @return 列的数据类型
     */
    private static String determineColumnType(List<Map<String, Object>> dataList, String columnName) {
        for (Map<String, Object> data : dataList) {
            Object value = data.get(columnName);
            if (value instanceof Number) {
                return "DOUBLE";
            } else if (value instanceof Boolean) {
                return "BOOLEAN";
            } else if (value instanceof Date) {
                return "TIMESTAMP";
            }
        }
        return "STRING"; // 默认为字符串类型
    }

    /**
     * 执行分组查询
     *
     * @param tableName    表名
     * @param xColumnName  X轴列名
     * @param yColumnNames Y轴列名数组
     * @return 查询结果列表。如果 yColumnNames 为空，返回 List<Map<String, Object>>；否则返回 List<List<Map<String, Object>>>
     * @throws SQLException 如果 SQL 执行失败
     */
    public static List executeQueryValue(String tableName, String xColumnName, String... yColumnNames) throws SQLException {
        // 输入校验
        if (tableName == null || tableName.trim().isEmpty()) {
            throw new IllegalArgumentException("表名不能为空");
        }
        if (xColumnName == null || xColumnName.trim().isEmpty()) {
            throw new IllegalArgumentException("X轴列名不能为空");
        }

        // 构建SQL语句
        StringBuilder columnDefinitions = new StringBuilder();

        List<String> validYColumns;
        if (yColumnNames == null || yColumnNames.length == 0) {
            columnDefinitions.append("COUNT(").append(validateColumnName(xColumnName)).append(") AS total");
            validYColumns = Collections.emptyList();
        } else {
            validYColumns = new ArrayList<>();
            for (String yColumnName : yColumnNames) {
                if (yColumnName != null && !yColumnName.trim().isEmpty()) {
                    String validatedName = validateColumnName(yColumnName);
                    validYColumns.add(validatedName);
                    if (columnDefinitions.length() > 0) {
                        columnDefinitions.append(",");
                    }
                    columnDefinitions.append("SUM(").append(validatedName).append(") AS ").append(validatedName);
                }
            }
        }

        if (validYColumns.isEmpty() && columnDefinitions.length() == 0) {
            throw new IllegalArgumentException("有效的Y轴列名不能为空");
        }

        String query = String.format("SELECT %s, %s FROM %s GROUP BY %s",
                validateColumnName(xColumnName),
                columnDefinitions.toString(),
                validateTableName(tableName),
                validateColumnName(xColumnName));

        try (Connection conn = getConnection(); Statement stmt = conn.createStatement()) {
            ResultSet rs = stmt.executeQuery(query);

            if (validYColumns.isEmpty()) {
                List<Map<String, Object>> result = new ArrayList<>();
                while (rs.next()) {
                    Map<String, Object> rowMap = new HashMap<>();
                    rowMap.put(xColumnName, rs.getObject(xColumnName));
                    rowMap.put("total", rs.getObject("total"));
                    result.add(rowMap);
                }
                return result;
            } else {
                List<List<Map<String, Object>>> resultList = new ArrayList<>();
                while (rs.next()) {
                    for (String yColumnName : validYColumns) {
                        Map<String, Object> rowMap = new HashMap<>();
                        rowMap.put(xColumnName, rs.getObject(xColumnName));
                        rowMap.put("total", rs.getObject(yColumnName));
                        if (resultList.size() < validYColumns.indexOf(yColumnName) + 1) {
                            resultList.add(new ArrayList<>());
                        }
                        resultList.get(validYColumns.indexOf(yColumnName)).add(rowMap);
                    }
                }
                return resultList.size() == 1 ? resultList.get(0) : resultList;
            }

        } catch (SQLException | ClassNotFoundException e) {
            System.err.println("SQL 执行失败: " + e.getMessage());
            throw new SQLException("执行分组查询失败: " + e.getMessage(), e);
        }
    }

    /**
     * 验证表名合法性
     *
     * @param tableName 表名
     * @return 合法的表名
     * @throws IllegalArgumentException 如果表名非法
     */
    private static String validateTableName(String tableName) {
        if (!tableName.matches("[a-zA-Z_][a-zA-Z0-9_]*")) {
            throw new IllegalArgumentException("非法表名: " + tableName);
        }
        return tableName;
    }

    /**
     * 验证列名合法性
     *
     * @param columnName 列名
     * @return 合法的列名
     * @throws IllegalArgumentException 如果列名非法
     */
    private static String validateColumnName(String columnName) {
        if (!columnName.matches("[a-zA-Z_][a-zA-Z0-9_]*")) {
            throw new IllegalArgumentException("非法列名: " + columnName);
        }
        return columnName;
    }

    /**
     * 获取数据库连接
     *
     * @return 数据库连接对象
     * @throws SQLException           如果连接失败
     * @throws ClassNotFoundException 如果驱动加载失败
     */
    private static Connection getConnection() throws SQLException, ClassNotFoundException {
        Class.forName("org.apache.hive.jdbc.HiveDriver");
        Properties properties = new Properties();
        properties.setProperty("user", USER);
        properties.setProperty("password", PASSWORD);
        return DriverManager.getConnection(JDBC_URL, properties);
    }
}
