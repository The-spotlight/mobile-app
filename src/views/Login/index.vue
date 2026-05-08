<template>
  <div class="login-page">
    <div class="login-header">
      <h1 class="login-title">欢迎回来</h1>
      <p class="login-subtitle">登录您的账户</p>
    </div>

    <van-form @submit="onSubmit" class="login-form">
      <van-cell-group inset>
        <van-field
          v-model="form.phone"
          name="phone"
          label="手机号"
          placeholder="请输入手机号"
          :rules="[{ required: true, message: '请输入手机号' }]"
          type="tel"
        />
        <van-field
          v-model="form.password"
          name="password"
          label="密码"
          placeholder="请输入密码"
          :rules="[{ required: true, message: '请输入密码' }]"
          type="password"
        />
      </van-cell-group>

      <div class="login-actions">
        <van-button
          round
          block
          type="primary"
          native-type="submit"
          :loading="loading"
          loading-text="登录中..."
        >
          登录
        </van-button>

        <van-button
          round
          block
          plain
          type="primary"
          class="register-btn"
          @click="goRegister"
        >
          没有账号？立即注册
        </van-button>
      </div>
    </van-form>

    <div class="demo-tip">
      <p>测试账号：13800138000 / 123456</p>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { showToast } from 'vant'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const loading = ref(false)
const form = reactive({
  phone: '',
  password: '',
})

async function onSubmit() {
  loading.value = true
  try {
    await new Promise((r) => setTimeout(r, 800))
    userStore.login({
      phone: form.phone,
      nickname: `用户${form.phone.slice(-4)}`,
      avatar: 'https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg',
    })
    showToast({ message: '登录成功', type: 'success' })
    const redirect = route.query.redirect || '/workbench'
    router.replace(redirect)
  } catch (e) {
    showToast({ message: '登录失败', type: 'fail' })
  } finally {
    loading.value = false
  }
}

function goRegister() {
  router.push('/register')
}
</script>

<style lang="scss" scoped>
.login-page {
  min-height: 100vh;
  padding: 40px 16px;
  background: var(--bg-color-page);
}

.login-header {
  text-align: center;
  margin-bottom: 40px;

  .login-title {
    font-size: 28px;
    font-weight: 700;
    color: var(--text-color);
    margin-bottom: 8px;
  }

  .login-subtitle {
    font-size: 14px;
    color: var(--text-color-secondary);
  }
}

.login-form {
  .van-cell-group--inset {
    margin: 0 0 24px;
  }
}

.login-actions {
  padding: 0 16px;

  .register-btn {
    margin-top: 12px;
  }
}

.demo-tip {
  margin-top: 40px;
  text-align: center;
  font-size: 12px;
  color: var(--text-color-tertiary);
}
</style>
