// 使用sequelize连接数据库
const Sequelize = require('sequelize');
const log4js = require('../utils/log4js');
const sequelize = new Sequelize('dev', 'root', '123456', {
    host: 'localhost',
    dialect: 'mysql',
    // operatorsAliases: true, // 启用操作符别名
    // logging: false, // 关闭日志输出
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000,
    },
    // define: {
    //     timestamps: false, // 关闭时间戳
    // },
});

sequelize.authenticate().then(() => {
    log4js.info('连接成功!');
}).catch(err => {
    log4js.error('连接失败!', err);
});

// 根据模型自动新建表格
sequelize.sync()
module.exports = sequelize;
