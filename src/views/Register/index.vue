<template>
  <div class="register-page">
    <van-nav-bar title="注册" left-arrow @click-left="goBack" />

    <van-form @submit="onSubmit" class="register-form">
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
          v-model="form.nickname"
          name="nickname"
          label="昵称"
          placeholder="请输入昵称"
          :rules="[{ required: true, message: '请输入昵称' }]"
        />
        <van-field
          v-model="form.password"
          name="password"
          label="密码"
          placeholder="请输入密码（6位以上）"
          :rules="[
            { required: true, message: '请输入密码' },
            { min: 6, message: '密码至少6位' },
          ]"
          type="password"
        />
        <van-field
          v-model="form.confirmPassword"
          name="confirmPassword"
          label="确认密码"
          placeholder="请再次输入密码"
          :rules="[
            { required: true, message: '请确认密码' },
            {
              validator: () => form.password === form.confirmPassword,
              message: '两次密码不一致',
            },
          ]"
          type="password"
        />
      </van-cell-group>

      <div class="register-actions">
        <van-button
          round
          block
          type="primary"
          native-type="submit"
          :loading="loading"
          loading-text="注册中..."
        >
          注册
        </van-button>
      </div>
    </van-form>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { showToast } from 'vant'

const router = useRouter()
const userStore = useUserStore()

const loading = ref(false)
const form = reactive({
  phone: '',
  nickname: '',
  password: '',
  confirmPassword: '',
})

async function onSubmit() {
  loading.value = true
  try {
    await new Promise((r) => setTimeout(r, 800))
    userStore.login({
      phone: form.phone,
      nickname: form.nickname,
      avatar: 'https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg',
    })
    showToast({ message: '注册成功', type: 'success' })
    router.replace('/workbench')
  } catch (e) {
    showToast({ message: '注册失败', type: 'fail' })
  } finally {
    loading.value = false
  }
}

function goBack() {
  router.back()
}
</script>

<style lang="scss" scoped>
.register-page {
  min-height: 100vh;
  padding: 20px 0;
  background: var(--bg-color-page);
}

.register-form {
  margin-top: 20px;

  .van-cell-group--inset {
    margin: 0 16px 24px;
  }
}

.register-actions {
  padding: 0 16px;
}
</style>
