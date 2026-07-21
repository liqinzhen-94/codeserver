import { createRouter, createWebHashHistory } from "vue-router";

const routes = [
    {
        path: '/login',
        name: 'login',
        component: () => import('@/views/Login.vue')
    },
    {
        path: '/',
        name: 'main',
        component: () => import('@/views/Main.vue'),
        redirect: 'home',
    },
    {
        path: '/404',
        name: '404',
        component: () => import('@/views/404.vue')
    }
    // {
    //     path: "/",
    //     name: "main",
    //     component: () => import("@/views/Main.vue"),
    //     redirect: "/home",
    //     children: [
    //         {
    //             path: "home",
    //             name: "home",
    //             label: "首页",
    //             component: () => import("@/views/Home.vue"),
    //         },
    //         {
    //             path: 'mall',
    //             name: "mall",
    //             label: "商品管理",
    //             component: () => import("@/views/Mall.vue"),

    //         },
    //         {
    //             path: "user",
    //             name: "user",
    //             label: "用户管理",
    //             component: () => import("@/views/User.vue"),
    //         },
    //     ]
    // }

]

const router = createRouter({
    history: createWebHashHistory(),
    routes,
});

export default router;