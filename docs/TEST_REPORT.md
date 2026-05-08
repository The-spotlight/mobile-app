# 测试报告

## 单元测试

使用 Vitest 进行单元测试。

### 测试范围

- `stores/user.spec.js`: 用户状态管理（登录、登出）
- `router/index.spec.js`: 路由基础功能

### 运行命令

```bash
npm run test
```

### 预期结果

- user store: 4 个用例通过
- router: 1 个用例通过

## E2E 测试

使用 Playwright 进行端到端测试。

### 测试范围

- 首页加载与底部导航显示
- 底部 Tab 切换
- 工作台快捷操作
- 统计页面访问

### 运行命令

```bash
npm run test:e2e
```

### 模拟器配置

- 视口: 375x667 (iPhone SE)
- 设备: Pixel 5

## 测试结果

### 单元测试 (Vitest)

- user store: 4 个用例通过
- router: 1 个用例通过
- **总计: 5 passed**

### E2E 测试 (Playwright)

- 首页加载并显示底部导航: ✓
- 底部导航切换页面: ✓
- 工作台显示快捷操作: ✓
- 统计页面可访问: ✓
- **总计: 4 passed**

执行 `npm run test` 和 `npm run test:e2e` 可获取最新测试结果。
