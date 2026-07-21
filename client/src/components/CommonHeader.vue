<template>
    <div class="header">
        <div class="l-content">
            <el-button size="small" class="el-button" @click="handleCollapse">
                <component is="menu" class="icons"></component>
            </el-button>
            <el-breadcrumb separator="/" class="bread">
                <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
                <el-breadcrumb-item v-if="current" :to="current.path">{{ current.label }}</el-breadcrumb-item>

            </el-breadcrumb>
        </div>
        <div class="r-content">
            <el-dropdown>
                <div class="el-dropdown-link">
                    <img :src="getImageUrl('user')" alt="" class="user" />
                    <span class="user-name">马喽</span>
                    <el-icon><arrow-down color="#fff" /></el-icon>
                </div>
                <template #dropdown>
                    <el-dropdown-menu>
                        <el-dropdown-item>个人中心</el-dropdown-item>
                        <el-dropdown-item @click="handleLoginOut">退出</el-dropdown-item>

                    </el-dropdown-menu>
                </template>
            </el-dropdown>
        </div>

    </div>
</template>

<script setup lang="ts">
import { useAllDataStore } from '@/stores/index.ts'
import { computed } from 'vue'
import { useRouter } from 'vue-router'
const router = useRouter()

const store = useAllDataStore()
const handleCollapse = () => {
    store.state.isCollapse = !store.state.isCollapse
}
const getImageUrl = (user: string) => {
    return new URL(`../assets/images/${user}.png`, import.meta.url).href
}

const handleLoginOut = () => {
    //执行重置方法
    store.clearn()

    router.push("/login")
}

const current = computed(() => store.state.currentMenu)
console.log('当前菜单', current.value)

</script>

<style scoped lang="less">
.header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 60px;
    background-color: #333;
    color: #fff;
}

.l-content {
    display: flex;
    align-items: center;
    height: 100%;

    .el-button {
        margin-right: 10px;
    }

}

.r-content {

    .el-dropdown-link {
        display: flex;
        align-items: center;
    }

    .user {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        color: #fff;
        display: inline-block;
        margin-right: 10px;
    }

    .user-name {
        color: #fff;
        margin-right: 5px;
    }
}

.icons {
    width: 20px;
    height: 20px;
}

:deep(.bread span) {
    color: #fff !important;
    cursor: pointer !important;
}
</style>