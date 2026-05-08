/**
 * E2E 测试 - 应用核心流程
 */
import { test, expect } from '@playwright/test'

test.describe('移动端应用', () => {
  test('首页加载并显示底部导航', async ({ page }) => {
    await page.goto('/')
    const tabbar = page.locator('.van-tabbar')
    await expect(tabbar).toBeVisible()
    await expect(tabbar.getByText('工作台')).toBeVisible()
    await expect(tabbar.getByText('首页')).toBeVisible()
    await expect(tabbar.getByText('扫码')).toBeVisible()
    await expect(tabbar.getByText('我的')).toBeVisible()
  })

  test('底部导航切换页面', async ({ page }) => {
    await page.goto('/')
    await page.locator('.van-tabbar').getByText('首页').click()
    await expect(page.getByText('资讯动态')).toBeVisible({ timeout: 3000 })
    await page.locator('.van-tabbar').getByText('我的').click()
    await expect(page.getByText('设置')).toBeVisible({ timeout: 3000 })
  })

  test('工作台显示快捷操作', async ({ page }) => {
    await page.goto('/workbench')
    await expect(page.getByText('快捷操作')).toBeVisible()
    await expect(page.getByText('数据统计').first()).toBeVisible()
  })

  test('统计页面可访问', async ({ page }) => {
    await page.goto('/statistics')
    await expect(page.getByText('折线图')).toBeVisible()
    await expect(page.getByText('柱状图')).toBeVisible()
    await expect(page.getByText('饼图')).toBeVisible()
  })
})
