<template>
  <div class="workbench-page">
    <van-pull-refresh v-model="refreshing" @refresh="onRefresh">
      <div class="workbench-header">
        <div class="welcome-section">
          <h1 class="welcome-title">
            {{ greeting }}，{{ userStore.userInfo?.nickname || '用户' }}
          </h1>
          <p class="welcome-subtitle">欢迎使用移动端应用</p>
        </div>
      </div>

      <div class="quick-actions">
        <h2 class="section-title">快捷操作</h2>
        <van-grid :column-num="4" :border="false">
          <van-grid-item
            v-for="item in quickActions"
            :key="item.path"
            :icon="item.icon"
            :text="item.text"
            @click="handleQuickAction(item)"
          />
        </van-grid>
      </div>

      <div class="common-functions">
        <h2 class="section-title">常用功能</h2>
        <van-cell-group inset>
          <van-cell
            v-for="func in commonFunctions"
            :key="func.path"
            :title="func.title"
            :icon="func.icon"
            is-link
            @click="handleNavigate(func.path)"
          />
        </van-cell-group>
      </div>

      <div class="recent-activity">
        <h2 class="section-title">最近动态</h2>
        <van-skeleton v-if="loading" :row="5" />
        <van-cell-group v-else inset>
          <van-cell
            v-for="(item, index) in recentList"
            :key="index"
            :title="item.title"
            :label="item.time"
          />
        </van-cell-group>
      </div>
    </van-pull-refresh>
  </div>
</template>

<script setup>
defineOptions({ name: 'Workbench' })
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()

const refreshing = ref(false)
const loading = ref(true)
const recentList = ref([])

const quickActions = [
  { text: '数据统计', icon: 'chart-trending-o', path: '/statistics' },
  { text: '扫码', icon: 'scan', path: '/scan' },
  { text: '设置', icon: 'setting-o', path: '/settings' },
  { text: '关于', icon: 'info-o', path: '/about' },
]

const commonFunctions = [
  { title: '数据统计', icon: 'bar-chart-o', path: '/statistics' },
  { title: '个人设置', icon: 'setting-o', path: '/settings' },
  { title: '关于我们', icon: 'info-o', path: '/about' },
]

const greeting = computed(() => {
  const hour = new Date().getHours()
  if (hour < 6) return '夜深了'
  if (hour < 9) return '早上好'
  if (hour < 12) return '上午好'
  if (hour < 14) return '中午好'
  if (hour < 18) return '下午好'
  if (hour < 22) return '晚上好'
  return '夜深了'
})

function handleQuickAction(item) {
  router.push(item.path)
}

function handleNavigate(path) {
  router.push(path)
}

async function fetchRecent() {
  loading.value = true
  await new Promise((r) => setTimeout(r, 800))
  recentList.value = [
    { title: '完成数据统计查看', time: '2分钟前' },
    { title: '扫码识别成功', time: '1小时前' },
    { title: '登录系统', time: '今天 09:00' },
  ]
  loading.value = false
}

async function onRefresh() {
  await fetchRecent()
  refreshing.value = false
}

onMounted(() => {
  fetchRecent()
})
</script>

<style lang="scss" scoped>
.workbench-page {
  // min-height: 100vh;
  padding-bottom: 20px;
  background: linear-gradient(180deg, var(--primary-color) 0%, var(--bg-color-page) 120px);
}

.workbench-header {
  padding: 24px 16px 32px;
}

.welcome-section {
  .welcome-title {
    font-size: 22px;
    font-weight: 600;
    color: #fff;
    margin-bottom: 4px;
  }

  .welcome-subtitle {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.85);
  }
}

.quick-actions,
.common-functions,
.recent-activity {
  margin: 0 12px;
  padding: 16px;
  background: var(--bg-color-card);
  border-radius: 12px;
  box-shadow: 0 2px 12px var(--shadow-color);
  margin-bottom: 12px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: 12px;
  padding-left: 4px;
}

.van-cell-group--inset {
  margin: 0;
}
</style>
