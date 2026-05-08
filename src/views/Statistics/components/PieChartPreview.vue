<template>
  <v-chart class="chart" :option="option" autoresize />
</template>

<script setup>
import { computed } from 'vue'
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { PieChart } from 'echarts/charts'
import { TooltipComponent, LegendComponent } from 'echarts/components'

use([CanvasRenderer, PieChart, TooltipComponent, LegendComponent])

const option = computed(() => ({
  tooltip: { trigger: 'item' },
  legend: {
    bottom: 8,
    left: 'center',
    itemGap: 16,
    itemWidth: 10,
    itemHeight: 10,
    textStyle: { fontSize: 11 },
  },
  series: [{
    type: 'pie',
    radius: ['38%', '62%'],
    center: ['50%', '42%'],
    avoidLabelOverlap: true,
    label: { show: true, fontSize: 10, formatter: '{b}' },
    labelLine: { show: true, length: 8, length2: 6 },
    data: [
      { value: 335, name: '类型A', itemStyle: { color: '#1989fa' } },
      { value: 234, name: '类型B', itemStyle: { color: '#07c160' } },
      { value: 135, name: '类型C', itemStyle: { color: '#ff976a' } },
      { value: 148, name: '类型D', itemStyle: { color: '#ee0a24' } },
    ],
  }],
}))
</script>

<style scoped>
.chart {
  width: 100%;
  height: 100%;
  min-height: 160px;
}
</style>
