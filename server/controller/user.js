// user 控制器
const User = require('../model/user');
const Op = require('sequelize').Op;

// 查找所有用户
const listAll = async (ctx) => {
    const page = ctx.query.page || 1;
    const pageSize = ctx.query.pageSize || 10;
    const name = ctx.query.name || '';

    const offset = (page - 1) * pageSize;
    try {
        const result = await User.findAndCountAll({
            where: {
                name: {
                    [Op.like]: `%${name}%`
                }
            },
            offset,
            limit: pageSize,
            order: [
                ['createdAt', 'DESC']
            ]
        });
        ctx.body = {
            code: 200,
            total: result.count,
            data: {
                list: result.rows,
                count: result.count

            },

            page,
            pageSize,
            msg: 'success'
        }


    } catch (error) {

    }



}

// 创建用户
const create = async (ctx) => {
    const params = ctx.request.body;
    console.log(params); // 打印请求体参数

    try {
        const { id, ...createParams } = params;
        await User.create(createParams);
        ctx.body = {
            code: 200,
            data: '用户创建成功'
        }
    } catch (error) {
        const msg = error.errors[0]
        ctx.body = {
            code: 500,
            data: msg.value + msg.message
        }
    }
}


// 更新用户
// 更新用户
const update = async (ctx) => {
    try {
        const { id, name, age, sex, birth, addr } = ctx.request.body;
        const user = await User.findByPk(id);
        if (!user) {
            ctx.body = {
                code: 404,
                message: '用户不存在'
            }
            return;
        }
        // 打包更新字段为对象
        const updateData = { name, age, sex, birth, addr };
        // 正确调用update
        const [affectedRows] = await User.update(updateData, {
            where: { id }
        });
        // 正常返回JSON给前端
        ctx.body = {
            code: 200,
            msg: affectedRows > 0 ? '更新成功' : '未匹配到用户',
            data: affectedRows
        }
    } catch (err) {
        console.error('更新报错：', err);
        // 异常必须返回body，否则前端res为空
        ctx.body = {
            code: 500,
            msg: '更新失败',
            error: err.message
        }
    }
}


// 删除用户
const remove = async (ctx) => {
    const { id } = ctx.request.body;
    const user = await User.findByPk(id);
    console.log('删除用户id：', id); // 打印删除用户id
    console.log('删除用户：', user)
    if (!user) {
        ctx.body = {
            code: 404,
            message: '用户不存在'
        }
        return;
    }
    await user.destroy({
        where: { id }
    });
    ctx.body = {
        code: 200,
        message: '用户删除成功'
    }
}

module.exports = {
    listAll,
    create,
    update,
    remove
}