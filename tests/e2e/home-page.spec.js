import { test, expect } from '@playwright/test'

test.describe('Home Page', () => {
  test('should load and display home page', async ({ page }) => {
    await page.goto('/')
    
    // Check for main heading
    await expect(page.locator('h1')).toContainText('Welcome to Vue 3 + Vite')
    
    // Check for hero logo
    const logo = page.locator('.hero-logo')
    await expect(logo).toBeVisible()
  })

  test('should display feature cards', async ({ page }) => {
    await page.goto('/')
    
    // Should have multiple feature cards
    const featureCards = page.locator('.feature-card')
    await expect(featureCards).toHaveCount(4)
  })

  test('should have working navigation to sample page', async ({ page }) => {
    await page.goto('/')
    
    // Click on "View Sample Page" button
    await page.getByRole('link', { name: /view sample page/i }).click()
    
    // Should navigate to sample page
    await expect(page).toHaveURL('/sample')
    await expect(page.locator('h1')).toContainText('Sample Page')
  })

  test('should have working header navigation', async ({ page }) => {
    await page.goto('/')
    
    // Click on Sample in header
    await page.getByRole('link', { name: /^sample$/i }).click()
    
    // Should navigate to sample page
    await expect(page).toHaveURL('/sample')
  })

  test('should have working sidebar navigation', async ({ page }) => {
    await page.goto('/')
    
    // Click on Sample in sidebar
    const sidebarLink = page.locator('.sidebar-link').filter({ hasText: 'Sample' })
    await sidebarLink.click()
    
    // Should navigate to sample page
    await expect(page).toHaveURL('/sample')
  })

  test('should display quick start section', async ({ page }) => {
    await page.goto('/')
    
    // Check for quick start heading
    await expect(page.getByRole('heading', { name: /quick start/i })).toBeVisible()
    
    // Check for code block
    const codeBlock = page.locator('.code-block')
    await expect(codeBlock).toBeVisible()
    await expect(codeBlock).toContainText('npm install')
    await expect(codeBlock).toContainText('npm run dev')
  })
})
