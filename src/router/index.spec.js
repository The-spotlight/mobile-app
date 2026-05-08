/**
 * 路由单元测试
 */
import { describe, it, expect } from 'vitest'
import { createRouter, createMemoryHistory } from 'vue-router'

const routes = [
  { path: '/', name: 'Root', component: { template: '<div>Root</div>' } },
  { path: '/login', name: 'Login', component: { template: '<div>Login</div>' } },
]

describe('Router', () => {
  it('路由可导航', async () => {
    const router = createRouter({
      history: createMemoryHistory(),
      routes,
    })
    await router.push('/login')
    expect(router.currentRoute.value.name).toBe('Login')
  })
})
