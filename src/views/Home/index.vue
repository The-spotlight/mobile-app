<template>
  <div class="home-page">
    <van-pull-refresh v-model="refreshing" @refresh="onRefresh">
      <div class="home-banner">
        <van-swipe class="banner-swipe" :autoplay="3000" indicator-color="white">
          <van-swipe-item v-for="(banner, i) in banners" :key="i">
            <div class="banner-item" :style="{ background: banner.color }">
              <span>{{ banner.title }}</span>
            </div>
          </van-swipe-item>
        </van-swipe>
      </div>

      <div class="home-content">
        <van-notice-bar
          left-icon="volume-o"
          text="欢迎使用移动端应用，支持扫码、数据统计等功能。"
        />

        <div class="stats-overview">
          <van-row gutter="12">
            <van-col span="8">
              <div class="stat-card">
                <div class="stat-value">{{ overviewData.visits }}</div>
                <div class="stat-label">今日访问</div>
              </div>
            </van-col>
            <van-col span="8">
              <div class="stat-card">
                <div class="stat-value">{{ overviewData.scans }}</div>
                <div class="stat-label">扫码次数</div>
              </div>
            </van-col>
            <van-col span="8">
              <div class="stat-card">
                <div class="stat-value">{{ overviewData.users }}</div>
                <div class="stat-label">活跃用户</div>
              </div>
            </van-col>
          </van-row>
        </div>

        <div class="news-section">
          <h2 class="section-title">资讯动态</h2>
          <van-list
            v-model:loading="listLoading"
            :finished="listFinished"
            finished-text="没有更多了"
            @load="onLoadMore"
          >
            <van-cell
              v-for="item in newsList"
              :key="item.id"
              :title="item.title"
              :label="item.summary"
              @click="handleNewsClick(item)"
            />
          </van-list>
        </div>
      </div>
    </van-pull-refresh>
  </div>
</template>

<script setup>
defineOptions({ name: 'Home' })
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

const refreshing = ref(false)
const listLoading = ref(false)
const listFinished = ref(false)
const newsList = ref([])
const page = ref(1)
const pageSize = 10

const banners = [
  { title: '移动端应用', color: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
  { title: 'Vue 3 + Vant 4', color: 'linear-gradient(135deg, #1989fa 0%, #07c160 100%)' },
  { title: '数据可视化', color: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
]

const overviewData = ref({
  visits: 128,
  scans: 56,
  users: 89,
})

async function onRefresh() {
  page.value = 1
  listFinished.value = false
  newsList.value = []
  overviewData.value = {
    visits: Math.floor(Math.random() * 100) + 80,
    scans: Math.floor(Math.random() * 50) + 30,
    users: Math.floor(Math.random() * 60) + 50,
  }
  await onLoadMore()
  refreshing.value = false
}

async function onLoadMore() {
  if (listFinished.value) return
  listLoading.value = true
  await new Promise((r) => setTimeout(r, 500))
  const mockNews = [
    { id: 1, title: '系统更新公告', summary: '功能持续优化中' },
    { id: 2, title: '扫码功能优化', summary: '提升识别准确率' },
    { id: 3, title: '数据统计升级', summary: '新增多种图表类型' },
  ]
  const start = (page.value - 1) * pageSize
  const newItems = mockNews.map((n, i) => ({
    ...n,
    id: start + i + 1,
    title: `${n.title} - ${page.value}`,
  }))
  newsList.value = [...newsList.value, ...newItems]
  page.value++
  if (page.value > 3) listFinished.value = true
  listLoading.value = false
}

function handleNewsClick(item) {
  router.push({ path: '/statistics', query: { from: 'news' } })
}
</script>

<style lang="scss" scoped>
.home-page {
  min-height: 100vh;
  padding-bottom: 20px;
  background: var(--bg-color-page);
}

.home-banner {
  margin-bottom: 12px;

  .banner-swipe {
    height: 160px;
    border-radius: 0 0 16px 16px;
    overflow: hidden;
  }

  .banner-item {
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    font-weight: 600;
    color: #fff;
  }
}

.home-content {
  padding: 0 12px;
}

.stats-overview {
  margin: 16px 0;

  .stat-card {
    background: var(--bg-color-card);
    border-radius: 12px;
    padding: 16px;
    text-align: center;
    box-shadow: 0 2px 8px var(--shadow-color);
  }

  .stat-value {
    font-size: 24px;
    font-weight: 700;
    color: var(--primary-color);
  }

  .stat-label {
    font-size: 12px;
    color: var(--text-color-secondary);
    margin-top: 4px;
  }
}

.news-section {
  margin-top: 20px;

  .section-title {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 12px;
    color: var(--text-color);
  }
}
</style>
