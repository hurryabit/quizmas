import { expect, test, type Page } from '@playwright/test'

const fullscreen = (page: Page, on: boolean) =>
  page.waitForFunction((on) => (document.fullscreenElement !== null) === on, on)

test('a key press that starts the game goes fullscreen, and leaving it pauses', async ({ page }) => {
  const messages: string[] = []
  page.on('console', (m) => messages.push(m.text()))
  page.on('pageerror', (e) => messages.push(e.message))
  await page.goto('/')
  await page.keyboard.press('Enter') // opens the picker: no fullscreen yet
  expect(await page.evaluate(() => document.fullscreenElement)).toBeNull()
  await page.keyboard.press('Enter') // to the start button
  await page.keyboard.press('Enter') // starts the game
  await fullscreen(page, true)
  await expect(page.locator('.counter')).toHaveCount(1)

  // Leaving fullscreen, as Esc would, pauses. Resuming goes fullscreen again.
  await page.evaluate(() => document.exitFullscreen())
  await fullscreen(page, false)
  await expect(page.locator('.controls.large')).toBeVisible()
  await page.keyboard.press('Backspace')
  await fullscreen(page, true)
  await expect(page.locator('.counter')).toHaveCount(1)

  // Esc pauses (in a real browser it also leaves fullscreen). Leaving then changes nothing.
  await page.keyboard.press('Escape')
  await expect(page.locator('.controls.large')).toBeVisible()
  await page.evaluate(() => document.fullscreenElement && document.exitFullscreen())
  await fullscreen(page, false)
  await expect(page.locator('.controls.large')).toHaveCount(1)
  expect(messages).toEqual([])
})

test.describe('on an iPad', () => {
  test.use({ viewport: { width: 1180, height: 820 }, hasTouch: true, isMobile: true })

  test('tapping Start goes fullscreen, and so does Resume', async ({ page }) => {
    await page.goto('/')
    await page.locator('h1').tap()
    expect(await page.evaluate(() => document.fullscreenElement)).toBeNull()
    await page.locator('.start').tap()
    await fullscreen(page, true)
    await page.evaluate(() => document.exitFullscreen())
    await fullscreen(page, false)
    await page.getByRole('button', { name: 'Resume', exact: true }).tap()
    await fullscreen(page, true)
  })
})
