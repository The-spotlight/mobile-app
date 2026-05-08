<template>
  <van-config-provider :theme="userStore.theme">
    <router-view v-slot="{ Component }">
      <transition name="page" mode="out-in">
        <keep-alive :include="keepAliveList">
          <component :is="Component" />
        </keep-alive>
      </transition>
    </router-view>
  </van-config-provider>
</template>

<script setup>
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()
const keepAliveList = ['Workbench', 'Home', 'Mine']
</script>

<style lang="scss">
// App 级样式已在 global.scss 中定义
</style>
