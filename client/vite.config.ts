import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import AutoImport from "unplugin-auto-import/vite";
import Components from "unplugin-vue-components/vite";
import { ElementPlusResolver } from "unplugin-vue-components/resolvers";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    AutoImport({
      resolvers: [ElementPlusResolver()],
    }),
    Components({
      resolvers: [ElementPlusResolver()],
    }),
  ],

  // 配置服务器端口和自动打开浏览器等选项
  server: {
    port: 5000, // 设置服务器端口号
    open: true, // 设置服务器启动时自动打开浏览器
    cors: true, // 允许跨域请求
    proxy: {
      // 设置代理
      "/api": {
        target: "http://localhost:3001", // 目标地址
        changeOrigin: true, // 允许跨域
        rewrite: (path) => path.replace(/^\/api/, ""), // 重写路径
      },
    },
  },
  resolve: {
    alias: [
      // 配置别名
      { find: "@", replacement: "/src" },
    ],
  },
});
