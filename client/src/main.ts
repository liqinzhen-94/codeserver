import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";
import router from "./router";
// 引入样式
import "@/assets/less/reset.less";
// 引入pinia
import { createPinia } from "pinia";
// 引入mockjs
import "@/api/mock.js";
// 引入api接口
import * as api from "@/api/api.js";
import * as ElementPlusIconsVue from "@element-plus/icons-vue";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
// 现在pinia已激活，才能调用仓库！
import { useAllDataStore } from "@/stores/index.ts";

// 1. 第一步：创建pinia实例
const pinia = createPinia();
// 2. 创建vue应用
const app = createApp(App);
// 全局api挂载
app.config.globalProperties.$api = api;
// 3. 优先挂载pinia（必须最早use）
app.use(pinia);
// 注册ElementPlus、图标
app.use(ElementPlus);
const store = useAllDataStore();
store.addMenu(router, "refresh");

// 最后挂载路由 + 挂载页面（mount放最后）
app.use(router).mount("#app");

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component);
}

function isRoute(to) {
  return router.getRoutes().filter((item) => item.path === to.path).length > 0;
}

router.beforeEach((to, from) => {
  //如果要跳转的不是login,且token不存在(可以通过不存在token判断出用户未登录)
  if (to.path !== "/login" && !store.state.token) {
    //跳转到login
    return { name: "login" };
  }
  //如果路由记录不存在
  if (!isRoute(to)) {
    //跳转到404界面
    return { name: "404" };
  }
});
