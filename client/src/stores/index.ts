import { defineStore } from "pinia";
import { ref, watch } from "vue";
import type { RouteRecordRaw } from "vue-router";

const initState = () => {
  return {
    isCollapse: false,
    tags: [
      {
        path: "/home",
        name: "home",
        label: "首页",
        icon: "el-icon-s-home",
      },
    ],
    currentMenu: "",
    menuList: [],
    token: "",
    routeList: [] as Array<() => void>,
  };
};

export const useAllDataStore = defineStore("allData", () => {
  const state = ref(initState());

  function selectMenu(val: any) {
    if (val.name === "home") {
      state.value.currentMenu = null;
    } else {
      state.value.currentMenu = val;
      console.log("当前选择的菜单：", state.value.currentMenu);
      const index = state.value.tags.findIndex(
        (item) => item.name === val.name,
      );
      index === -1 && state.value.tags.push(val);
    }
  }

  function updateTags(tag: any) {
    const index = state.value.tags.findIndex((item) => item.name === tag.name);
    if (index > -1) state.value.tags.splice(index, 1);
  }

  function updateMenuList(val: any[]) {
    state.value.menuList = val;
    console.log(state.value.menuList);
  }

  // 合并成单个addMenu，通过type区分刷新/登录
  function addMenu(router: any, type: string) {
    // 页面刷新逻辑
    if (type === "refresh") {
      //这个判断是看持久化数据是否存在，因为这个addMenu我们需要放到main.js中执行，第一次加载项目的时候，会执行但是因为没有持久化数据，所以不是刷新，直接return出去
      if (JSON.parse(localStorage.getItem("store"))) {
        //读取持久化数据，赋值给state
        state.value = JSON.parse(localStorage.getItem("store"));
        //routeList保存的函数，存储的时候不能解析，其中的值就是null，这里重新赋值[]
        state.value.routeList = [];
      } else {
        return;
      }
    }

    // 登录后生成动态路由
    const module = import.meta.glob("../views/**/*.vue");
    const routeArr: RouteRecordRaw[] = [];
    const menu = state.value.menuList;

    menu.forEach((item) => {
      if (item.children?.length) {
        item.children.forEach((child) => {
          const url = `../views/${child.url}.vue`;
          child.component = module[url];
        });
        routeArr.push(...item.children);
      } else {
        const url = `../views/${item.url}.vue`;
        item.component = module[url];
        routeArr.push(item);
      }
    });

    // 清空旧路由
    state.value.routeList.forEach((fn) => fn());
    state.value.routeList = [];

    // 添加子路由，父路由name=home
    routeArr.forEach((route) => {
      const delFn = router.addRoute("main", route);
      state.value.routeList.push(delFn);
    });
  }

  // 退出清空
  function clearn() {
    state.value.routeList.forEach((fn) => fn?.());
    state.value = initState();
    localStorage.removeItem("store");
  }

  // 持久化监听
  watch(
    state,
    (newObj) => {
      if (!newObj.token) return;
      // 过滤无法序列化的函数数组
      //   const save = { ...newVal, routeList: [] };
      localStorage.setItem("store", JSON.stringify(newObj));
    },
    { deep: true },
  );

  return {
    state,
    selectMenu,
    updateTags,
    updateMenuList,
    addMenu,
    clearn,
  };
});
