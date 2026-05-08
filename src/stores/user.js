/**
 * 用户状态管理
 * 支持登录/注册，本地存储用户信息
 */
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

const STORAGE_KEY = 'mobile_app_user'
const THEME_KEY = 'mobile_app_theme'

export const useUserStore = defineStore('user', () => {
  const userInfo = ref(null)
  const theme = ref(localStorage.getItem(THEME_KEY) || 'light')

  const isLoggedIn = computed(() => !!userInfo.value)

  function loadFromStorage() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        userInfo.value = JSON.parse(stored)
      }
    } catch (e) {
      console.error('Failed to load user from storage:', e)
    }
  }

  function login(user) {
    userInfo.value = user
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
  }

  function logout() {
    userInfo.value = null
    localStorage.removeItem(STORAGE_KEY)
  }

  function updateUser(updates) {
    if (userInfo.value) {
      userInfo.value = { ...userInfo.value, ...updates }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userInfo.value))
    }
  }

  function toggleTheme() {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
    localStorage.setItem(THEME_KEY, theme.value)
    document.documentElement.setAttribute('data-theme', theme.value)
  }

  function initTheme() {
    document.documentElement.setAttribute('data-theme', theme.value)
  }

  loadFromStorage()
  initTheme()

  return {
    userInfo,
    theme,
    isLoggedIn,
    login,
    logout,
    updateUser,
    toggleTheme,
    initTheme,
    loadFromStorage,
  }
})
