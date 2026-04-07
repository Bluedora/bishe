package com.cl.config;

import org.apache.spark.SparkConf;
import org.apache.spark.api.java.JavaRDD;
import org.apache.spark.api.java.JavaSparkContext;
import org.apache.spark.sql.*;
import org.apache.spark.sql.types.DataType;
import org.apache.spark.sql.types.DataTypes;
import org.apache.spark.sql.types.StructField;
import org.apache.spark.sql.types.StructType;
import org.springframework.stereotype.Component;

import java.io.Serializable;
import java.net.InetAddress;
import java.security.Timestamp;
import java.util.*;
import java.util.stream.Collectors;

import static org.apache.spark.sql.functions.sum;

@Component
public class SparkConfig implements Serializable {
    // 使用volatile关键字确保多线程环境下的可见性和有序性
    private static volatile SparkSession sparkSession = null;

    /**
     * 获取SparkSession实例，使用双重检查锁定模式实现单例
     *
     * @return SparkSession实例
     */
    public static SparkSession getSparkSession() {
        if (sparkSession == null) {
            synchronized (SparkSession.class) {
                if (sparkSession == null) {
                    try {
                        String windowsIp = getLocalHostLANAddress().getHostAddress();
                        SparkConf conf = new SparkConf().setAppName("mySpark").setMaster("spark://localhost:7077");
                        // 设置序列化方式为KryoSerializer
                        conf.set("spark.serializer", "org.apache.spark.serializer.KryoSerializer");
                        // 设置JVM内存，避免内存不足导致启动失败
                        conf.set("spark.testing.memory", "471859200");
                        conf.set("spark.executor.memory", "1g");
                        conf.set("spark.driver.host", windowsIp);
                        sparkSession = SparkSession.builder().config(conf).getOrCreate();
                    } catch (Exception e) {
                        throw new RuntimeException(e);
                    }
                }
            }
        }
        return sparkSession;
    }

    // 获取本地可路由IP（跳过回环地址和虚拟网卡）
    private static InetAddress getLocalHostLANAddress() throws Exception {
        return InetAddress.getLocalHost();  // 或使用更复杂的网卡探测逻辑
    }

    /**
    * 将List<Map<String, Object>>数据转换为Dataset<Row>，并进行归集和统计
    *
    * @param dataList     原始数据列表
    * @param xColumnName  X轴列名
    * @param yColumnNames Y轴列名数组
    * @return 统计后的Dataset<Row>
    */
    public static Dataset<Row> value(List<Map<String, Object>> dataList, String xColumnName, String... yColumnNames) {
        // 获取SparkSession的JavaSparkContext
        JavaSparkContext sparkContext = new JavaSparkContext(getSparkSession().sparkContext());

        String[] columnNames = new String[1 + yColumnNames.length];
        columnNames[0] = xColumnName;
        for (int i = 0; i < yColumnNames.length; i++) {
            columnNames[i + 1] = yColumnNames[i];
        }
        // 定义schema，根据传入的列名动态创建结构类型
        StructType schema = createSchema(dataList, columnNames);

        // 将List<Map<String, Object>>转换为List<Row>
        List<Row> rows = dataList.stream()
                .map(map -> {
                    // 创建一个对象数组，用于存储Row的值
                    Object[] values = new Object[1 + yColumnNames.length];
                    values[0] = map.get(xColumnName); // xColumnName的值

                    // 遍历yColumnNames，填充剩余的值
                    for (int i = 0; i < yColumnNames.length; i++) {
                        values[i + 1] = map.get(yColumnNames[i]); // yColumnNames的值
                    }

                    return RowFactory.create(values);
                })
                .collect(Collectors.toList());

        // 将List<Row>转换为JavaRDD<Row>
        JavaRDD<Row> rowRDD = sparkContext.parallelize(rows);

        // 将JavaRDD<Row>转换为Dataset<Row>
        Dataset<Row> dataDataset = getSparkSession().createDataFrame(rowRDD, schema);

        Column[] sumExprs = Arrays.stream(yColumnNames)
                .map(col -> sum(col).alias("sum_" + col))
                .toArray(Column[]::new);
        return dataDataset.groupBy(xColumnName).agg(sumExprs[0], Arrays.copyOfRange(sumExprs, 1, sumExprs.length));
    }


    /**
     * 将List<Map<String, Object>>数据转换为Dataset<Row>，并进行归集和统计
     *
     * @param dataList   原始数据列表
     * @param columnName 列名
     * @return 统计后的Dataset<Row>
     */
    public static Dataset<Row> group(List<Map<String, Object>> dataList, String columnName) {
        // 获取SparkSession的JavaSparkContext
        JavaSparkContext sparkContext = new JavaSparkContext(getSparkSession().sparkContext());

        // 定义schema，根据传入的列名动态创建结构类型
        StructType schema = createSchema(dataList, columnName);


        // 将List<Map<String, Object>>转换为List<Row>
        List<Row> rows = dataList.stream()
                .map(map -> RowFactory.create(map.get(columnName)))
                .collect(Collectors.toList());

        // 将List<Row>转换为JavaRDD<Row>
        JavaRDD<Row> rowRDD = sparkContext.parallelize(rows);

        // 将JavaRDD<Row>转换为Dataset<Row>
        Dataset<Row> dataDataset = getSparkSession().createDataFrame(rowRDD, schema);

        return dataDataset.groupBy(columnName).count();
    }

    /**
     * 清理数据，去除空值和重复值
     *
     * @param dataList 原始数据列表
     * @return 清理后的Dataset<Row>
     */
    public static Dataset<Row> cleanData(List<Map<String, Object>> dataList, String xColumnName, String... yColumnNames) {
        // 获取SparkSession的JavaSparkContext
        JavaSparkContext sparkContext = new JavaSparkContext(getSparkSession().sparkContext());

        String[] columnNames = new String[1 + yColumnNames.length];
        columnNames[0] = xColumnName;
        for (int i = 0; i < yColumnNames.length; i++) {
            columnNames[i + 1] = yColumnNames[i];
        }
        // 定义schema，根据传入的列名动态创建结构类型
        StructType schema = createSchema(dataList, columnNames);
        // 将List<Map<String, Object>>转换为List<Row>
        List<Row> rows = dataList.stream()
                .map(map -> {
                    // 创建一个对象数组，用于存储Row的值
                    Object[] values = new Object[1 + yColumnNames.length];
                    values[0] = map.get(xColumnName); // xColumnName的值

                    // 遍历yColumnNames，填充剩余的值
                    for (int i = 0; i < yColumnNames.length; i++) {
                        values[i + 1] = map.get(yColumnNames[i]); // yColumnNames的值
                    }

                    return RowFactory.create(values);
                })
                .collect(Collectors.toList());

        // 将List<Row>转换为JavaRDD<Row>
        JavaRDD<Row> rowRDD = sparkContext.parallelize(rows);

        // 将JavaRDD<Row>转换为Dataset<Row>
        Dataset<Row> dataDataset = getSparkSession().createDataFrame(rowRDD, schema);

        // 去除空值
        Dataset<Row> cleanedDataset = dataDataset.na().drop();

        // 去除重复值
        // cleanedDataset = cleanedDataset.dropDuplicates();

        return cleanedDataset;
    }


    /**
     * 将Dataset<Row>转换为List<Map<String, Object>>
     *
     * @param dataset Dataset<Row>实例
     * @return 转换后的List<Map<String, Object>>
     */
    public static List<Map<String, Object>> datasetToMapList(Dataset<Row> dataset) {
        return dataset.collectAsList().stream()
                .map(row -> {
                    Map<String, Object> map = new HashMap<>();
                    for (String columnName : row.schema().fieldNames()) {
                        map.put(columnName, row.getAs(columnName));
                    }
                    return map;
                })
                .collect(Collectors.toList());
    }

    /**
     * 根据 dataList 动态构建 StructType（schema）
     *
     * @param dataList 数据源，用于推断字段类型
     * @param columnNames 字段名列表
     * @return StructType
     */
    public static StructType createSchema(List<Map<String, Object>> dataList, String... columnNames) {
        List<StructField> fields = new ArrayList<>();
        if (dataList != null && !dataList.isEmpty()) {
            for (String columnName : columnNames) {
                Object value = dataList.get(0).get(columnName);
                DataType dataType = inferDataType(value);
                fields.add(DataTypes.createStructField(columnName, dataType, true));
            }
        } else {
            // 默认 fallback：全部设为 StringType
            for (String columnName : columnNames) {
                fields.add(DataTypes.createStructField(columnName, DataTypes.StringType, true));
            }
        }

        return DataTypes.createStructType(fields);
    }

    private static DataType inferDataType(Object value) {
        if (value == null) return DataTypes.StringType;
        if (value instanceof Integer) return DataTypes.IntegerType;
        if (value instanceof Long) return DataTypes.LongType;
        if (value instanceof Double || value instanceof Float) return DataTypes.DoubleType;
        if (value instanceof String) return DataTypes.StringType;
        if (value instanceof Boolean) return DataTypes.BooleanType;
        if (value instanceof Date || value instanceof java.sql.Date || value instanceof java.time.LocalDate)
            return DataTypes.DateType;
        if (value instanceof Timestamp || value instanceof java.time.LocalDateTime) return DataTypes.TimestampType;
        return DataTypes.StringType;
    }

}
