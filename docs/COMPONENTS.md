# 组件设计规范文档

## 通用组件使用说明

### 1. Vant 4 组件

项目使用 Vant 4 按需自动导入，无需手动引入。常用组件示例：

```vue
<!-- 按钮 -->
<van-button type="primary" @click="handleClick">确定</van-button>

<!-- 单元格 -->
<van-cell title="标题" value="内容" is-link />

<!-- 弹窗 -->
<van-dialog v-model:show="show" title="提示" message="内容" />

<!-- 轻提示 -->
import { showToast } from 'vant'
showToast('操作成功')
```

### 2. 布局组件

#### MainLayout

主布局，包含底部 TabBar 导航。

- 使用方式：作为根路由的 component，通过 `router-view` 渲染子路由
- 子路由：workbench、home、scan、mine

### 3. 图表组件

#### vue-echarts

统计页面使用 ECharts 进行数据可视化：

```vue
<template>
  <v-chart class="chart" :option="chartOption" autoresize />
</template>

<script setup>
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { LineChart } from 'echarts/charts'
// 按需引入所需模块
use([LineChart, ...])
</script>
```

### 4. 样式变量

全局 SCSS 变量定义于 `src/styles/variables.scss`：

- `--primary-color`: 主色
- `--bg-color-page`: 页面背景
- `--text-color`: 主文字颜色
- `--border-color`: 边框颜色


### 5. 路由懒加载

所有页面组件均使用动态 import 实现懒加载，优化首屏性能：

```js
component: () => import('@/views/Workbench/index.vue')
```

### 6. KeepAlive 缓存

工作台、首页、我的三个 Tab 页面启用 KeepAlive，切换时保留状态。需在组件内使用 `defineOptions({ name: 'ComponentName' })` 指定名称。
