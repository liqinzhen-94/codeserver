<template>
    <div class="common-layout">
        <el-container class="lay-container">
            <!-- 自定义左侧的菜单组件 -->
            <common-aside />
            <el-container>
                <!-- 自定义头部组件 -->
                <el-header class="el-header">
                    <common-header />
                </el-header>
                <common-tab />
                <el-main class="right-main">
                    <!-- 路由出口 -->
                    <router-view />
                </el-main>
            </el-container>

        </el-container>
    </div>
</template>
<script setup lang="ts">

import CommonAside from '@/components/CommonAside.vue'
import CommonHeader from '@/components/CommonHeader.vue'
import CommonTab from "@/components/CommonTab.vue"

console.log('Main.vue loaded');

</script>
<style scoped lang="less">
.common-layout,
.lay-container {
    height: 100%;

}

.el-header {
    background-color: #333;
    height: 60px;
}

.right-main {
    height: calc(100% - 60px);
}
</style>
