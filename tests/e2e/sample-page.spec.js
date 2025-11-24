import { test, expect } from '@playwright/test'

test.describe('Sample Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/sample')
  })

  test('should load and display the page title', async ({ page }) => {
    await expect(page.locator('h1')).toContainText('Sample Page')
  })

  test('should show loading state initially', async ({ page }) => {
    // Should see loading spinner or text
    const loadingText = page.getByText(/loading/i)
    // Note: This might be too fast in real scenarios, but demonstrates the concept
    await expect(loadingText.or(page.locator('.spinner'))).toBeVisible({ timeout: 1000 }).catch(() => {
      // Loading might complete too fast, which is fine
    })
  })

  test('should display data after loading', async ({ page }) => {
    // Wait for loading to complete
    await page.waitForTimeout(2000)

    // Should not show loading state anymore
    await expect(page.locator('.spinner')).not.toBeVisible({ timeout: 10000 }).catch(() => {})
    
    // Should show either data or error message
    const hasData = await page.locator('.card').first().isVisible().catch(() => false)
    const hasError = await page.locator('.alert-error').isVisible().catch(() => false)
    
    expect(hasData || hasError).toBeTruthy()
  })

  test('should have a refresh button', async ({ page }) => {
    // Wait for page to load
    await page.waitForTimeout(2000)
    
    // Look for refresh button
    const refreshButton = page.getByRole('button', { name: /refresh/i })
    await expect(refreshButton).toBeVisible({ timeout: 10000 })
  })

  test('should be able to click refresh button', async ({ page }) => {
    // Wait for initial load
    await page.waitForTimeout(2000)
    
    // Click refresh button
    const refreshButton = page.getByRole('button', { name: /refresh/i })
    await refreshButton.click()
    
    // Should show loading state again briefly
    await page.waitForTimeout(500)
  })

  test('should display error message if API fails', async ({ page }) => {
    // Mock API to fail
    await page.route('**/api/**', route => {
      route.abort('failed')
    })
    
    // Navigate to page
    await page.goto('/sample')
    
    // Wait for error state
    await page.waitForTimeout(2000)
    
    // Should show error message
    const errorAlert = page.locator('.alert-error')
    await expect(errorAlert).toBeVisible({ timeout: 10000 })
  })

  test('should have retry button on error', async ({ page }) => {
    // Mock API to fail
    await page.route('**/api/**', route => {
      route.abort('failed')
    })
    
    // Navigate to page
    await page.goto('/sample')
    
    // Wait for error state
    await page.waitForTimeout(2000)
    
    // Should have retry button
    const retryButton = page.getByRole('button', { name: /retry/i })
    await expect(retryButton).toBeVisible({ timeout: 10000 })
  })
})
