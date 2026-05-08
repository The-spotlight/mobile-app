<template>
  <div class="statistics-page">
    <van-nav-bar title="数据统计" left-arrow @click-left="$router.back()" />

    <van-pull-refresh v-model="refreshing" @refresh="onRefresh">
      <div class="stats-content">
        <div class="chart-card" v-for="item in chartTypes" :key="item.type">
          <h3 class="chart-title">{{ item.title }}</h3>
          <div class="chart-preview" @click="goDetail(item.type)">
            <component :is="item.preview" />
          </div>
          <van-button size="small" type="primary" plain block @click="goDetail(item.type)">
            查看详情
          </van-button>
        </div>
      </div>
    </van-pull-refresh>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import LineChartPreview from './components/LineChartPreview.vue'
import BarChartPreview from './components/BarChartPreview.vue'
import PieChartPreview from './components/PieChartPreview.vue'

const router = useRouter()
const refreshing = ref(false)

const chartTypes = [
  { type: 'line', title: '折线图 - 访问趋势', preview: LineChartPreview },
  { type: 'bar', title: '柱状图 - 数据对比', preview: BarChartPreview },
  { type: 'pie', title: '饼图 - 占比分布', preview: PieChartPreview },
]

function goDetail(type) {
  router.push(`/statistics/detail/${type}`)
}

async function onRefresh() {
  await new Promise((r) => setTimeout(r, 500))
  refreshing.value = false
}
</script>

<style lang="scss" scoped>
.statistics-page {
  min-height: 100vh;
  background: var(--bg-color-page);
}

.stats-content {
  padding: 16px;
}

.chart-card {
  background: var(--bg-color-card);
  border-radius: 12px;
  padding: 16px;
  margin-bottom: 16px;
  box-shadow: 0 2px 12px var(--shadow-color);

  .chart-title {
    font-size: 16px;
    font-weight: 600;
    color: var(--text-color);
    margin-bottom: 12px;
  }

  .chart-preview {
    height: 180px;
    margin-bottom: 16px;
    cursor: pointer;
  }

  .van-button {
    margin-top: 12px;
  }
}
</style>
