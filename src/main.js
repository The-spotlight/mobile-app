/**
 * 应用入口文件
 * 集成 Vue Router、Pinia、Vant 样式
 */
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { useUserStore } from '@/stores/user'
import 'vant/lib/index.css'
import './styles/global.scss'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
app.mount('#app')
useUserStore().initTheme()
