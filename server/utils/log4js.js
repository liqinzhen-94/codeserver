const log4js = require('log4js');

log4js.configure({
    appenders: {
        console: { type: 'console' },
        info: {
            type: 'file',
            filename: 'logs/all-log.log'
        },
        error: {
            type: 'dateFile',
            filename: 'logs/log.log',
            pattern: 'yyyy-MM-dd.log', // 每天创建一个新的日志文件
            alwaysIncludePattern: true, // 每次写入都追加日志

        },

    },
    categories: {
        default: { appenders: ['console'], level: 'debug' },
        info: {
            appenders: ['info', 'console'],
            level: 'info'
        },
        error: {
            appenders: ['console', 'error'],
            level: 'error'
        }, // 只输出error和fatal级别的日志
    }
});


const level = {
    debug: log4js.levels.DEBUG,
    info: log4js.levels.INFO,
    warn: log4js.levels.WARN,
    error: log4js.levels.ERROR,
    fatal: log4js.levels.FATAL,
    trace: log4js.levels.TRACE
};

// 日志的输出等级
exports.debug = (content) => {
    const logger = log4js.getLogger('debug');
    logger.level = level.debug;
    logger.debug(content);
}

exports.info = (content) => {
    const logger = log4js.getLogger('info');
    logger.level = level.info;
    logger.info(content);
}


exports.error = (content) => {
    const logger = log4js.getLogger('error');
    logger.level = level.error;
    logger.error(content);
}

