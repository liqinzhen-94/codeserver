<template>
    <div class="body-login">
        <div class="login-container">
            <h3>欢迎登录</h3>
            <!-- ref绑定表单实例 -->
            <el-form :model="loginForm" :rules="rules" ref="loginFormRef" label-width="80px">
                <el-form-item label="用户名:" prop="username">
                    <el-input v-model="loginForm.username"></el-input>
                </el-form-item>
                <el-form-item label="密码:" prop="password">
                    <el-input type="password" v-model="loginForm.password"></el-input>
                </el-form-item>
                <el-form-item>
                    <el-button type="primary" @click="submitForm">登录</el-button>
                    <el-button @click="resetForm">重置</el-button>
                </el-form-item>
            </el-form>
        </div>
    </div>
</template>

<script setup lang="ts">
import { reactive, ref, getCurrentInstance } from 'vue'
import type { FormInstance } from 'element-plus'

// 表单数据
const loginForm = reactive({
    username: '',
    password: ''
})

// 表单ref实例
const loginFormRef = ref<FormInstance>()
const { proxy } = getCurrentInstance() as any
import { useRouter } from 'vue-router'
import { useAllDataStore } from '@/stores/index.ts'
const store = useAllDataStore()

const router = useRouter()

// 校验规则
const rules = reactive({
    username: [
        { required: true, message: '请输入用户名', trigger: 'blur' }
    ],
    password: [
        { required: true, message: '请输入密码', trigger: 'blur' }
    ]
})

// 提交：通过表单实例校验
const submitForm = () => {
    if (!loginFormRef.value) return
    loginFormRef.value.validate(async (valid: boolean) => {
        if (valid) {
            const res = await proxy.$api.getMenu(loginForm);
            if (res) {

                console.log('菜单数据', res)
                store.updateMenuList(res.menuList)
                store.state.token = res.token
                //在这里执行添加路由方法,并传入router
                store.addMenu(router)
                router.push("/home")
            }
            proxy.$message.success('登录成功')
            // 登录成功后，跳转到首页

        } else {
            console.log('error submit!!')
            return false
        }
    })
}

// 重置：调用表单实例resetFields，清空输入框+清除校验提示
const resetForm = () => {
    if (!loginFormRef.value) return
    loginFormRef.value.resetFields()
}
</script>

<style scoped lang="less">
// 全局html、body高度铺满，否则外层100%失效
:deep(html, body) {
    margin: 0;
    height: 100%;
}

.body-login {
    width: 100%;
    height: 100%;
    // 只保留图片背景，删除无效纯色
    background: url('@/assets/images/background.png') no-repeat center / cover;
}

.login-container {
    width: 350px;
    background-color: #fff;
    border: 1px solid #eaeaea;
    border-radius: 15px;
    padding: 35px 15px 25px 5px;
    box-shadow: 0 0 25px #cacaca;
    margin: 250px auto;

    h3 {
        text-align: center;
        margin-bottom: 20px;
        color: #505450;
    }

    :deep(.el-form-item__content) {
        justify-content: center;
    }
}
</style>
