

#  Codeserver 项目简介

Codeserver 是一个基于 Vue 3 和 Node.js (Koa) 构建的全栈应用示例项目。该项目旨在提供一个现代化的前后端分离开发架构，包含了前端管理界面（Vue 3 + TypeScript + Vite）和后端 API 服务（Koa + Sequelize），并配套了完善的 API 文档和模拟数据，便于快速开发和学习。

## 主要特性

*   **前后端分离架构**：清晰划分前端展示层与后端服务层。
*   **现代化前端技术栈**：使用 Vue 3, TypeScript, Vite, Pinia, Vue Router。
*   **Mock 数据支持**：内置模拟数据接口，无需启动后端即可进行前端开发和调试。
*   **响应式布局**：提供通用的后台管理布局组件。
*   **Koa 后端服务**：基于 Node.js 轻量级框架构建。
*   **数据库集成**：预留了 Sequelize 数据库配置。

## 技术栈

### 前端 (Client)
*   **框架**: Vue 3
*   **语言**: TypeScript
*   **构建工具**: Vite
*   **状态管理**: Pinia
*   **路由**: Vue Router
*   **UI 库**: 原生 Vue 组件 (包含 CommonAside, CommonHeader, CommonTab 等)

### 后端 (Server)
*   **框架**: Koa 2
*   **数据库**: Sequelize (配置位于 `server/config/db.js`)
*   **日志**: Log4js (运行日志位于 `server/logs/`)

## 项目结构

```
codeserver/
├── client/                 # 前端项目目录
│   ├── src/
│   │   ├── api/           # 接口请求及 Mock 数据
│   │   │   ├── request.js # axios 封装
│   │   │   └── mockData/  # 模拟数据 (user, home, permission)
│   │   ├── components/    # 公共组件
│   │   ├── views/         # 页面视图 (Home, Login, User, Mall 等)
│   │   ├── router/        # 路由配置
│   │   ├── stores/        # Pinia 状态管理
│   │   └── config/        # 配置文件
│   └── ...
├── server/                 # 后端项目目录
│   ├── config/            # 数据库配置 (db.js)
│   ├── app.js             # Koa 入口文件
│   └── bin/www            # 启动脚本
└── .gitee/                # Gitee 平台配置 (Issue/PR 模板)
```

## 快速开始

### 前端 (Client)

1.  进入客户端目录：
    ```bash
    cd client
    ```

2.  安装依赖：
    ```bash
    npm install
    # 或者使用 yarn
    # yarn install
    ```

3.  启动开发服务器：
    ```bash
    npm run dev
    ```
    启动后，通常访问 `http://localhost:5173` (具体端口以终端输出为准)。

4.  **接口配置说明**：
    项目默认使用 `src/api/mockData` 中的模拟数据。如果需要连接真实后端，请修改 `src/api/request.js` 或相关配置文件中的 baseURL。

### 后端 (Server)

1.  进入服务端目录：
    ```bash
    cd server
    ```

2.  安装依赖：
    ```bash
    npm install
    ```

3.  **数据库配置**：
    修改 `server/config/db.js` 文件，配置您的数据库连接信息（如 MySQL/PostgreSQL）。

4.  启动服务：
    ```bash
    npm start
    # 或者直接运行
    # node app.js
    ```
    服务默认运行在 `http://localhost:3000`。

## 接口文档概览

项目中前端已内置部分模拟接口，主要包含以下模块：

*   **用户管理 (User)**: 用户列表查询、登录 (Mock)。
*   **首页 (Home)**: 数据统计等。
*   **权限 (Permission)**: 菜单权限模拟。

详细的 API 请求逻辑可在 `client/src/api/mockData/` 目录下查看。
