<template>
  <div class="mine-page">
    <div
      class="user-header"
      :class="{ 'clickable': !userStore.isLoggedIn }"
      @click="handleHeaderClick"
    >
      <div class="user-avatar">
        <van-image
          round
          width="64"
          height="64"
          :src="userStore.userInfo?.avatar || 'https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg'"
        />
      </div>
      <div class="user-info">
        <h2 class="user-name">{{ userStore.userInfo?.nickname || '未登录' }}</h2>
        <p class="user-phone">{{ userStore.userInfo?.phone || (userStore.isLoggedIn ? '' : '点击登录/注册') }}</p>
      </div>
      <van-icon v-if="!userStore.isLoggedIn" name="arrow" color="rgba(255,255,255,0.9)" size="20" />
    </div>

    <van-cell-group inset v-if="!userStore.isLoggedIn">
      <van-cell title="登录 / 注册" icon="user-circle-o" is-link to="/login" />
    </van-cell-group>
    <van-cell-group inset>
      <van-cell title="深色模式" icon="bulb-o">
        <template #right-icon>
          <van-switch :model-value="userStore.theme === 'dark'" @update:model-value="userStore.toggleTheme" size="24" />
        </template>
      </van-cell>
      <van-cell title="数据统计" icon="bar-chart-o" is-link to="/statistics" />
      <van-cell title="设置" icon="setting-o" is-link to="/settings" />
      <van-cell title="关于" icon="info-o" is-link to="/about" />
    </van-cell-group>

    <div class="logout-section" v-if="userStore.isLoggedIn">
      <van-button
        type="danger"
        block
        round
        plain
        class="logout-btn"
        @click="handleLogout"
      >
        退出登录
      </van-button>
    </div>
  </div>
</template>

<script setup>
defineOptions({ name: 'Mine' })
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()

function handleHeaderClick() {
  if (!userStore.isLoggedIn) {
    router.push('/login')
  }
}

function handleLogout() {
  userStore.logout()
  router.replace('/login')
}
</script>

<style lang="scss" scoped>
.mine-page {
  // min-height: 100vh;
  padding-bottom: 20px;
  background: var(--bg-color-page);
}

.user-header {
  display: flex;
  align-items: center;
  padding: 24px 16px;
  background: linear-gradient(135deg, var(--header-gradient-start) 0%, var(--header-gradient-end) 100%);
  border-radius: 0 0 24px 24px;
  margin-bottom: 12px;
  box-shadow: 0 4px 12px var(--shadow-color);

  &.clickable {
    cursor: pointer;
    transition: opacity 0.2s;

    &:active {
      opacity: 0.9;
    }
  }
}

.user-avatar {
  margin-right: 16px;
  border-radius: 50%;
  overflow: hidden;
}

.user-info {
  flex: 1;

  .user-name {
    font-size: 20px;
    font-weight: 600;
    color: #fff;
    margin-bottom: 4px;
  }

  .user-phone {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.88);
  }
}

.logout-section {
  margin-top: 12px;
  padding: 0 16px;
}

.logout-btn {
  margin-top: 24px;
  border-color: var(--danger-color) !important;
  color: var(--danger-color) !important;
}
</style>
