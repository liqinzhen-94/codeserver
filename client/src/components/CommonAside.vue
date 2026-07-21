<template>
    <el-aside :width="width" class="common-aside">
        <el-menu @open="handleOpen" @close="handleClose" background-color="#545c64" text-color="#fff"
            :collapse="isCollapse" :collapse-transition="false" active-text-color="#409EFF"
            :default-active="activeMenu">
            <h3 v-show="!isCollapse">通用后台管理系统</h3>
            <h3 v-show="isCollapse">后台</h3>
            <el-menu-item v-for="item in noChildren" :key="item.path" :index="item.path" @click="handleMenu(item)">
                <component class="icons" :is="item.icon" />
                <span>{{ item.label }}</span>
            </el-menu-item>
            <el-sub-menu v-for="item in hasChildren" :key="item.path" :index="item.path">
                <template #title>
                    <component class="icons" :is="item.icon" />
                    <span>{{ item.label }}</span>
                </template>
                <el-menu-item-group>
                    <el-menu-item v-for="(subItem, subIndex) in item.children" :key="subItem.path"
                        @click="handleMenu(subItem)" :index="subItem.path">
                        <component class=" icons" :is="subItem.icon" />
                        <span>{{ subItem.label }}</span>
                    </el-menu-item>
                </el-menu-item-group>

            </el-sub-menu>


        </el-menu>
    </el-aside>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useAllDataStore } from '@/stores/index.ts'
import { useRouter, useRoute } from 'vue-router'

const store = useAllDataStore()
const isCollapse = computed(() => store.state.isCollapse)
const width = computed(() => store.state.isCollapse ? '64px' : '180px')
const activeMenu = computed(() => route.path)

const handleOpen = (key: string, keyPath: string[]) => {
    console.log(key, keyPath)
}
const handleClose = (key: string, keyPath: string[]) => {
    console.log(key, keyPath)
}

const list = computed(() => store.state.menuList)
console.log('菜单列表', list)

const noChildren = computed(() => list.value.filter(item => !item.children))
const hasChildren = computed(() => list.value.filter(item => item.children))

const router = useRouter()
const route = useRoute()
const handleMenu = (item: any) => {
    console.log(item)

    router.push(item.path)
    store.selectMenu(item)

}
</script>

<style scoped lang="less">
.icons {
    width: 18px;
    margin-right: 5px;
}

.el-menu {
    border-right: none;

    h3 {
        color: #fff;
        text-align: center;
        line-height: 48px;

    }
}

.el-aside {
    background-color: #545c64;
    height: 100%;
}
</style>