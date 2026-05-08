<template>
  <div class="about-page">
    <van-nav-bar title="关于" left-arrow @click-left="$router.back()" />

    <div class="about-content">
      <div class="app-logo">
        <van-icon name="apps-o" size="80" color="var(--primary-color)" />
      </div>
      <h1 class="app-name">移动端应用</h1>
      <p class="app-version">版本 1.0.0</p>
      <p class="app-desc">
        基于 Vue 3 + Vant 4 开发的移动端应用，支持工作台、首页、扫码、个人中心等功能模块，
        采用响应式设计，适配主流移动设备。
      </p>

      <div class="info-list">
        <div class="info-item">
          <span class="info-label">技术栈</span>
          <span class="info-value">Vue 3 / Vite / Vant 4 / Pinia</span>
        </div>
        <div class="info-item">
          <span class="info-label">开发团队</span>
          <span class="info-value">移动端团队</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// 关于页面 - 展示应用信息
</script>

<style lang="scss" scoped>
.about-page {
  min-height: 100vh;
  background: var(--bg-color-page);
}

.about-content {
  padding: 24px 16px;
  text-align: center;
}

.app-logo {
  margin-bottom: 16px;
}

.app-name {
  font-size: 24px;
  font-weight: 700;
  color: var(--text-color);
  margin-bottom: 8px;
}

.app-version {
  font-size: 14px;
  color: var(--text-color-secondary);
  margin-bottom: 16px;
}

.app-desc {
  font-size: 14px;
  color: var(--text-color-secondary);
  line-height: 1.6;
  text-align: left;
  margin-bottom: 24px;
  padding: 0 8px;
}

.info-list {
  background: var(--bg-color-card);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px var(--shadow-color);
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 16px;
  font-size: 14px;
  border-bottom: 1px solid var(--border-color);

  &:last-child {
    border-bottom: none;
  }
}

.info-label {
  color: var(--text-color-secondary);
}

.info-value {
  color: var(--text-color);
}
</style>
