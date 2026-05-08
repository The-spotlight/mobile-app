/**
 * 用户 Store 单元测试
 */
import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useUserStore } from './user'

describe('useUserStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('初始状态未登录', () => {
    const store = useUserStore()
    expect(store.isLoggedIn).toBe(false)
    expect(store.userInfo).toBeNull()
  })

  it('登录后更新状态', () => {
    const store = useUserStore()
    const user = { phone: '13800138000', nickname: '测试用户' }
    store.login(user)
    expect(store.isLoggedIn).toBe(true)
    expect(store.userInfo).toEqual(user)
  })

  it('登出后清空状态', () => {
    const store = useUserStore()
    store.login({ phone: '138', nickname: 'Test' })
    store.logout()
    expect(store.isLoggedIn).toBe(false)
    expect(store.userInfo).toBeNull()
  })

  it('切换主题', () => {
    const store = useUserStore()
    const initialTheme = store.theme
    store.toggleTheme()
    expect(store.theme).not.toBe(initialTheme)
  })
})
