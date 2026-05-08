# 移动端应用

基于 Vue 3 + Vant 4 开发的移动端应用，包含工作台、首页、扫码、个人中心等核心模块，支持数据统计可视化、深色/浅色模式切换、下拉刷新等功能。

## 🛠 技术栈

- **前端框架**: Vue 3 (Composition API)
- **构建工具**: Vite 7
- **UI 组件库**: Vant 4
- **状态管理**: Pinia
- **路由管理**: Vue Router 4
- **样式**: Sass/Scss
- **图表**: ECharts + vue-echarts
- **扫码**: html5-qrcode

## 🚀 启动指南

### 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

访问 http://localhost:5173

### Docker 启动

```bash
# 在项目根目录 (label-2478) 执行
docker compose up --build
```

访问 http://localhost:32478

## 🔗 服务地址

- **本地开发**: http://localhost:5173
- **Docker 部署**: http://localhost:32478

## 🧪 测试

```bash
# 单元测试
npm run test

# E2E 测试（需先启动 dev 或由 playwright 自动启动）
npm run test:e2e
```

## 📁 项目结构

```
mobile-app/
├── src/
│   ├── layouts/          # 布局组件
│   │   └── MainLayout.vue # 主布局（含底部导航）
│   ├── views/            # 页面视图
│   │   ├── Workbench/    # 工作台
│   │   ├── Home/         # 首页
│   │   ├── Scan/         # 扫码
│   │   ├── Mine/         # 我的
│   │   ├── Login/        # 登录
│   │   ├── Register/     # 注册
│   │   ├── Statistics/   # 数据统计
│   │   ├── Settings/     # 设置
│   │   └── About/        # 关于
│   ├── stores/           # Pinia 状态
│   ├── router/           # 路由配置
│   └── styles/           # 全局样式
├── e2e/                  # E2E 测试
└── docs/                 # 组件规范文档
```

## 📱 功能说明

- **工作台**: 快捷操作、常用功能、最近动态
- **首页**: 轮播图、数据概览、资讯列表（下拉刷新、上拉加载）
- **扫码**: 调用摄像头识别二维码/条形码
- **我的**: 用户信息、深色模式切换、设置、退出登录
- **数据统计**: 折线图、柱状图、饼图
- **登录/注册**: 本地存储用户信息

## 📝 测试账号

- 手机号: 13800138000
- 密码: 123456
