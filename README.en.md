# Codeserver Project Introduction

Codeserver is a full-stack application example project built on Vue 3 and Node.js (Koa). This project aims to provide a modern separated frontend-backend development architecture, including a frontend management interface (Vue 3 + TypeScript + Vite) and a backend API service (Koa + Sequelize), coupled with comprehensive API documentation and mock data, facilitating rapid development and learning.

## Main Features

*   **Separated Frontend-Backend Architecture**: Clear division between the frontend presentation layer and the backend service layer.
*   **Modern Frontend Technology Stack**: Uses Vue 3, TypeScript, Vite, Pinia, Vue Router.
*   **Mock Data Support**: Built-in mock data interfaces; no need to start the backend to proceed with frontend development and debugging.
*   **Responsive Layout**: Provides generic backend management layout components.
*   **Koa Backend Service**: Built based on the lightweight Node.js framework.
*   **Database Integration**: Reserved Sequelize database configuration.

## Technology Stack

### Frontend (Client)
*   **Framework**: Vue 3
*   **Language**: TypeScript
*   **Build Tool**: Vite
*   **State Management**: Pinia
*   **Routing**: Vue Router
*   **UI Library**: Native Vue Components (including CommonAside, CommonHeader, CommonTab, etc.)

### Backend (Server)
*   **Framework**: Koa 2
*   **Database**: Sequelize (Configuration located at `server/config/db.js`)
*   **Logging**: Log4js (Runtime logs located at `server/logs/`)

## Project Structure

```
codeserver/
├── client/                 # Frontend project directory
│   ├── src/
│   │   ├── api/           # Interface requests and Mock data
│   │   │   ├── request.js # axios encapsulation
│   │   │   └── mockData/  # Mock data (user, home, permission)
│   │   ├── components/    # Public components
│   │   ├── views/         # Page views (Home, Login, User, Mall, etc.)
│   │   ├── router/        # Routing configuration
│   │   ├── stores/        # Pinia state management
│   │   └── config/        # Configuration files
│   └── ...
├── server/                 # Backend project directory
│   ├── config/            # Database configuration (db.js)
│   ├── app.js             # Koa entry file
│   └── bin/www            # Startup script
└── .gitee/                # Gitee platform configuration (Issue/PR templates)
```

## Quick Start

### Frontend (Client)

1.  Enter the client directory:
    ```bash
    cd client
    ```

2.  Install dependencies:
    ```bash
    npm install
    # Or use yarn
    # yarn install
    ```

3.  Start the development server:
    ```bash
    npm run dev
    ```
    After starting, typically access `http://localhost:5173` (specific port subject to terminal output).

4.  **API Configuration Notes**:
    The project defaults to using mock data from `src/api/mockData`. If you need to connect to a real backend, please modify the baseURL in `src/api/request.js` or relevant configuration files.

### Backend (Server)

1.  Enter the server directory:
    ```bash
    cd server
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  **Database Configuration**:
    Modify the `server/config/db.js` file to configure your database connection information (e.g., MySQL/PostgreSQL).

4.  Start the service:
    ```bash
    npm start
    # Or run directly
    # node app.js
    ```
    The service runs by default on `http://localhost:3000`.

## API Documentation Overview

The frontend in the project has built-in some mock interfaces, mainly containing the following modules:

*   **User Management (User)**: User list query, Login (Mock).
*   **Home Page (Home)**: Data statistics, etc.
*   **Permission (Permission)**: Menu permission simulation.

Detailed API request logic can be viewed in the `client/src/api/mockData/` directory.