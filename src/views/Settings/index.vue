<template>
  <div class="settings-page">
    <van-nav-bar title="设置" left-arrow @click-left="$router.back()" />

    <van-cell-group inset>
      <van-cell title="清除缓存" icon="delete-o" :value="cacheSize" @click="clearCache" />
      <van-cell title="检查更新" icon="upgrade" :value="'已是最新'" @click="onCheckUpdate" />
    </van-cell-group>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { showToast } from 'vant'

const cacheSize = ref('0 KB')

function clearCache() {
  showToast({ message: '缓存已清除', type: 'success' })
  cacheSize.value = '0 KB'
}

function onCheckUpdate() {
  showToast({ message: '已是最新版本', type: 'success' })
}

onMounted(() => {
  cacheSize.value = '2.3 MB'
})
</script>

<style lang="scss" scoped>
.settings-page {
  min-height: 100vh;
  padding-bottom: 20px;
  background: var(--bg-color-page);
}
</style>
