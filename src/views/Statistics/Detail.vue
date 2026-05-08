<template>
  <div class="statistics-detail-page">
    <van-nav-bar :title="pageTitle" left-arrow @click-left="$router.back()" />

    <van-pull-refresh v-model="refreshing" @refresh="onRefresh">
      <div class="chart-container">
        <v-chart class="chart" :option="chartOption" autoresize />
      </div>
      <div class="chart-desc">
        <van-cell-group inset>
          <van-cell title="数据说明" :value="chartDesc" />
        </van-cell-group>
      </div>
    </van-pull-refresh>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart, BarChart, PieChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, LegendComponent } from 'echarts/components'

use([
  CanvasRenderer,
  LineChart,
  BarChart,
  PieChart,
  GridComponent,
  TooltipComponent,
  LegendComponent,
])

const route = useRoute()
const chartType = route.params.type
const refreshing = ref(false)

const pageTitle = computed(() => {
  const map = { line: '折线图', bar: '柱状图', pie: '饼图' }
  return map[chartType] || '统计详情'
})

const chartDesc = computed(() => {
  const map = {
    line: '近7日访问量趋势分析',
    bar: '各产品销量对比数据',
    pie: '各类型占比分布统计',
  }
  return map[chartType] || ''
})

const chartOption = computed(() => {
  if (chartType === 'line') {
    return {
      grid: { left: 50, right: 24, top: 24, bottom: 40 },
      tooltip: { trigger: 'axis' },
      xAxis: {
        type: 'category',
        data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
      },
      yAxis: { type: 'value' },
      series: [
        {
          name: '访问量',
          data: [120, 200, 150, 280, 180, 220, 190],
          type: 'line',
          smooth: true,
          itemStyle: { color: '#1989fa' },
          areaStyle: { color: 'rgba(25, 137, 250, 0.2)' },
        },
      ],
    }
  }
  if (chartType === 'bar') {
    return {
      grid: { left: 50, right: 24, top: 24, bottom: 40 },
      tooltip: { trigger: 'axis' },
      xAxis: {
        type: 'category',
        data: ['产品A', '产品B', '产品C', '产品D', '产品E', '产品F'],
      },
      yAxis: { type: 'value' },
      series: [
        {
          name: '销量',
          data: [65, 88, 72, 95, 58, 82],
          type: 'bar',
          itemStyle: {
            color: {
              type: 'linear',
              x: 0,
              y: 0,
              x2: 0,
              y2: 1,
              colorStops: [
                { offset: 0, color: '#1989fa' },
                { offset: 1, color: '#07c160' },
              ],
            },
          },
        },
      ],
    }
  }
  if (chartType === 'pie') {
    return {
      tooltip: { trigger: 'item' },
      legend: {
        bottom: 32,
        left: 'center',
        itemGap: 24,
        itemWidth: 14,
        itemHeight: 14,
        textStyle: { fontSize: 12 },
      },
      series: [
        {
          type: 'pie',
          radius: ['32%', '58%'],
          center: ['50%', '35%'],
          avoidLabelOverlap: true,
          label: {
            show: true,
            fontSize: 11,
            formatter: '{b}',
          },
          labelLine: {
            show: true,
            length: 10,
            length2: 6,
            smooth: false,
          },
          data: [
            { value: 335, name: '类型A', itemStyle: { color: '#1989fa' } },
            { value: 234, name: '类型B', itemStyle: { color: '#07c160' } },
            { value: 135, name: '类型C', itemStyle: { color: '#ff976a' } },
            { value: 148, name: '类型D', itemStyle: { color: '#ee0a24' } },
            { value: 98, name: '类型E', itemStyle: { color: '#7232dd' } },
          ],
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.2)',
            },
          },
        },
      ],
    }
  }
  return {}
})

async function onRefresh() {
  await new Promise((r) => setTimeout(r, 500))
  refreshing.value = false
}
</script>

<style lang="scss" scoped>
.statistics-detail-page {
  min-height: 100vh;
  background: var(--bg-color-page);
}

.chart-container {
  padding: 16px;
  background: var(--bg-color-card);
  margin: 16px;
  border-radius: 12px;
  box-shadow: 0 2px 12px var(--shadow-color);
}

.chart {
  width: 100%;
  height: 320px;
  padding-bottom: 24px;
}

.chart-desc {
  padding: 0 16px;
  margin-top: 8px;
}
</style>
