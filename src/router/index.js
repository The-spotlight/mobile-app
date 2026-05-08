/**
 * Vue Router 配置
 * 支持路由懒加载，优化首屏加载
 */
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    redirect: '/workbench',
    children: [
      {
        path: 'workbench',
        name: 'Workbench',
        meta: { title: '工作台', keepAlive: true },
        component: () => import('@/views/Workbench/index.vue'),
      },
      {
        path: 'home',
        name: 'Home',
        meta: { title: '首页', keepAlive: true },
        component: () => import('@/views/Home/index.vue'),
      },
      {
        path: 'scan',
        name: 'Scan',
        meta: { title: '扫码' },
        component: () => import('@/views/Scan/index.vue'),
      },
      {
        path: 'mine',
        name: 'Mine',
        meta: { title: '我的', keepAlive: true },
        component: () => import('@/views/Mine/index.vue'),
      },
    ],
  },
  {
    path: '/login',
    name: 'Login',
    meta: { title: '登录', noAuth: true },
    component: () => import('@/views/Login/index.vue'),
  },
  {
    path: '/register',
    name: 'Register',
    meta: { title: '注册', noAuth: true },
    component: () => import('@/views/Register/index.vue'),
  },
  {
    path: '/statistics',
    name: 'Statistics',
    meta: { title: '数据统计' },
    component: () => import('@/views/Statistics/index.vue'),
  },
  {
    path: '/statistics/detail/:type',
    name: 'StatisticsDetail',
    meta: { title: '统计详情' },
    component: () => import('@/views/Statistics/Detail.vue'),
  },
  {
    path: '/settings',
    name: 'Settings',
    meta: { title: '设置' },
    component: () => import('@/views/Settings/index.vue'),
  },
  {
    path: '/about',
    name: 'About',
    meta: { title: '关于' },
    component: () => import('@/views/About/index.vue'),
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// 路由守卫 - 设置页面标题
router.beforeEach((to, _from, next) => {
  document.title = to.meta.title ? `${to.meta.title} - 移动端应用` : '移动端应用'
  next()
})

export default router
