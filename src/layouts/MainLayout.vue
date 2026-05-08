<template>
  <div class="main-layout">
    <div class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <keep-alive :include="['Workbench', 'Home', 'Mine']">
            <component :is="Component" />
          </keep-alive>
        </transition>
      </router-view>
    </div>
    <van-tabbar v-model="activeTab" route placeholder>
      <van-tabbar-item to="/workbench" icon="wap-home-o" replace>工作台</van-tabbar-item>
      <van-tabbar-item to="/home" icon="home-o" replace>首页</van-tabbar-item>
      <van-tabbar-item to="/scan" icon="scan" replace>扫码</van-tabbar-item>
      <van-tabbar-item to="/mine" icon="user-o" replace>我的</van-tabbar-item>
    </van-tabbar>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const activeTab = ref(0)

const tabMap = {
  '/workbench': 0,
  '/home': 1,
  '/scan': 2,
  '/mine': 3,
}

watch(
  () => route.path,
  (path) => {
    if (tabMap[path] !== undefined) {
      activeTab.value = tabMap[path]
    }
  },
  { immediate: true }
)
</script>

<style lang="scss" scoped>
.main-layout {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bg-color-page);
}

.main-content {
  flex: 1;
  min-height: 0;
  overflow-x: hidden;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  padding-bottom: constant(safe-area-inset-bottom);
  padding-bottom: env(safe-area-inset-bottom);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
