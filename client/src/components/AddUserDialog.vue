<template>
    <el-dialog v-model="dialogVisible" :title="action === 'add' ? '新增用户' : '编辑用户'" width="40%"
        :before-close="handleClose">
        <el-form ref="userForm" :model="formUser" :rules="rules" label-width="90px">
            <!-- 第一行：姓名 + 年龄 -->
            <el-row :gutter="16">
                <el-col :span="12">
                    <el-form-item label="姓名" prop="name">
                        <el-input v-model="formUser.name" placeholder="请输入姓名" />
                    </el-form-item>
                </el-col>
                <el-col :span="12">
                    <el-form-item label="年龄" prop="age">
                        <el-input v-model.number="formUser.age" placeholder="请输入年龄" />
                    </el-form-item>
                </el-col>
            </el-row>

            <!-- 第二行：性别 + 出生日期 -->
            <el-row :gutter="16">
                <el-col :span="12">
                    <el-form-item label="性别" prop="sex">
                        <el-select v-model="formUser.sex" placeholder="请选择" style="width:100%">
                            <el-option label="男" :value="1" />
                            <el-option label="女" :value="0" />
                        </el-select>
                    </el-form-item>
                </el-col>
                <el-col :span="12">
                    <el-form-item label="出生日期" prop="birth">
                        <el-date-picker v-model="formUser.birth" type="date" placeholder="请选择日期" style="width:100%" />
                    </el-form-item>
                </el-col>
            </el-row>

            <!-- 第三行：地址 通栏 -->
            <el-row :gutter="16">
                <el-col :span="24">
                    <el-form-item label="地址" prop="addr">
                        <el-input v-model="formUser.addr" placeholder="请输入地址" />
                    </el-form-item>
                </el-col>
            </el-row>

            <!-- 底部按钮区域 -->
            <el-row justify="end" style="margin-top:20px">
                <el-col>
                    <el-button @click="handleCancel">取消</el-button>
                    <el-button type="primary" @click="onSubmit">确定</el-button>
                </el-col>
            </el-row>
        </el-form>
    </el-dialog>
</template>

<script setup lang="ts">
import { ref, reactive, getCurrentInstance } from 'vue';
import { ElMessage } from 'element-plus';
import type { FormInstance } from 'element-plus';

const dialogVisible = ref(false);
const action = ref<'add' | 'edit'>('add');

// 修复sex初始值为null（数字类型统一）
const formUser = reactive({
    name: '',
    age: '',
    sex: null as number | null,
    birth: '',
    addr: ''
});

// 校验规则
const rules = reactive({
    name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
    age: [{ required: true, message: '请输入年龄', trigger: 'blur' }],
    sex: [{ required: true, message: '请选择性别', trigger: 'change' }],
    birth: [{ required: true, message: '请选择出生日期', trigger: 'change' }],
    addr: [{ required: true, message: '请输入地址', trigger: 'blur' }]
});

const { proxy } = getCurrentInstance() as any;
const userForm = ref<FormInstance>();

// 完善日期格式化，增加类型与空值判断
const timeFormat = (time: string | Date | null) => {
    if (!time) return ''
    const t = new Date(time);
    const year = t.getFullYear();
    const month = t.getMonth() + 1;
    const date = t.getDate();
    const add = (m: number) => m < 10 ? "0" + m : m;
    return `${year}-${add(month)}-${add(date)}`;
};

// 修复show函数致命报错逻辑
const show = (prop: any) => {
    // 统一重置表单
    formUser.name = '';
    formUser.age = '';
    formUser.sex = 1;
    formUser.birth = '';
    formUser.addr = '';
    userForm.value?.clearValidate();

    action.value = prop.actionType;
    // 编辑赋值从第二个参数row读取，不再访问不存在的.actionType/.row
    if (prop.actionType === 'edit' && prop.row) {
        Object.assign(formUser, prop.row);
        // 后端sex是字符串时自动转为数字，下拉正常回显
        formUser.sex = prop.row.sex === '男' ? 1 : 0;
    }
    dialogVisible.value = true;
};

// 关闭弹窗
const hideDialog = () => {
    dialogVisible.value = false;
};

// 右上角叉号关闭回调
const handleClose = (done: () => void) => {
    done();
    userForm.value?.clearValidate();
};

// 取消按钮
const handleCancel = () => {
    dialogVisible.value = false;
    userForm.value?.clearValidate();
};

// 提交表单（修复性别判断逻辑、规范表单ref）
const onSubmit = async () => {
    if (!userForm.value) return;
    // Vue3标准表单校验，弃用不稳定的proxy.$refs
    userForm.value.validate(async (valid) => {
        if (!valid) {
            ElMessage({
                showClose: true,
                message: "请输入正确的内容",
                type: "error",
            })
            return;
        }

        let res = null
        // 日期格式化
        formUser.birth = /^\d{4}-\d{2}-\d{2}$/.test(formUser.birth)
            ? formUser.birth
            : timeFormat(formUser.birth)

        try {
            // 新增、编辑统一sex转数字，删除错误的文字判断
            const params = {
                ...formUser,
                sex: Number(formUser.sex)
            }
            if (action.value === "add") {
                res = await proxy.$api.addUser(params);
                ElMessage.success('新增成功');
            } else if (action.value === "edit") {
                res = await proxy.$api.editUser(params);
                console.log('更新结果',res);
                ElMessage.success('编辑成功');
            }

            if (res) {
                dialogVisible.value = false;
                userForm.value.resetFields()
                proxy.$emit('refresh')
            }
        } catch (err) {
            ElMessage.error(action.value === 'add' ? '新增失败' : '编辑失败');
        }
    })
};

// 暴露给父组件调用
defineExpose({
    show,
    hideDialog
});
</script>

<style scoped>
/* 统一所有输入组件宽度铺满单元格 */
:deep(.el-input__inner, .el-select, .el-date-editor) {
    width: 100%;
}

/* 统一表单行间距 */
:deep(.el-form-item) {
    margin-bottom: 18px;
}
</style>
