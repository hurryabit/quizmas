import { expect, test, type Page } from '@playwright/test'
import { roundCount, settle, shown, visibleGroups } from './helpers.ts'

const legend = (page: Page) => page.locator('.controls').evaluate((e) => (e as HTMLElement).innerText.replace(/\s+/g, ' ').trim())
const marks = (page: Page) => page.locator('.window .row .box').allInnerTexts()
const focused = (page: Page) => page.locator('.window .row.focused .name').innerText()

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test('Space ticks groups, Enter goes to the start button, then starts', async ({ page }) => {
  await page.keyboard.press(' ')
  await expect(page.locator('.picker'), 'Space opens the picker like any key').toBeVisible()
  expect(await legend(page)).toMatch(/↓ ↑\s*Move.*Space\s*Tick.*Enter\s*Start.*Backspace\s*Back/)
  expect(await legend(page)).not.toMatch(/→/)

  // Space on "All groups" unticks everything. Enter goes to the start button,
  // which refuses to start, and ← goes back.
  await page.keyboard.press(' ')
  expect((await marks(page)).every((m) => m === '')).toBe(true)
  await page.keyboard.press('Enter')
  await expect(page.locator('.start.focused')).toHaveCount(1)
  await page.keyboard.press('Enter')
  await expect(page.locator('.picker'), 'no start without a group').toBeVisible()
  await page.keyboard.press('ArrowLeft')
  expect(await focused(page)).toBe('All groups')

  // Tick the third group, untick and tick it again, then Enter twice starts.
  for (let i = 0; i < 3; i++) await page.keyboard.press('ArrowDown')
  await page.keyboard.press(' ')
  await expect(page.locator('.window .row').nth(3).locator('.box')).toHaveText('✓')
  expect(await page.evaluate(() => scrollY), 'Space does not scroll the page').toBe(0)
  await page.keyboard.press(' ')
  await expect(page.locator('.window .row').nth(3).locator('.box')).toHaveText('')
  await page.keyboard.press(' ')
  await page.keyboard.press('Enter')
  await expect(page.locator('.counter'), 'the first Enter does not start').toHaveCount(0)
  await page.keyboard.press('Enter')
  await expect(page.locator('.counter')).toHaveText(`1 / ${visibleGroups[2].rounds.length}`)
})

test('← jumps to the top of the list, which scrolls into view', async ({ page }) => {
  await page.keyboard.press('Enter')
  for (let i = 0; i < 15; i++) await page.keyboard.press('ArrowDown')
  await page.keyboard.press('ArrowLeft')
  await settle(page)
  expect(await focused(page)).toBe('All groups')
  const top = await page.locator('.window .row').first().boundingBox()
  const view = await page.locator('.window').boundingBox()
  expect(Math.abs(top!.y - view!.y)).toBeLessThan(1)
})

test('keys during a round, including a held key', async ({ page }) => {
  const total = roundCount(visibleGroups)
  await page.keyboard.press('Enter')
  await page.keyboard.press('Enter')
  await page.keyboard.press('Enter')
  await expect(page.locator('.counter')).toHaveText(`1 / ${total}`)
  await page.keyboard.press(' ')
  await expect.poll(() => shown(page, 'section .answer'), 'Space does nothing in a round').toBe(false)
  // A held Enter counts once: reveal, not next.
  await page.keyboard.down('Enter')
  await page.keyboard.down('Enter')
  await page.keyboard.up('Enter')
  await expect(page.locator('.counter')).toHaveText(`1 / ${total}`)
  await expect.poll(() => shown(page, 'section .answer')).toBe(true)
  await page.keyboard.press('Backspace')
  await expect.poll(() => shown(page, 'section .answer')).toBe(false)
  await page.keyboard.press('ArrowDown')
  await expect(page.locator('.hints span:not(.hidden)')).toHaveCount(1)
  await page.keyboard.press('ArrowUp')
  await expect(page.locator('.hints span:not(.hidden)')).toHaveCount(0)
  await page.keyboard.press('ArrowRight')
  await expect(page.locator('.counter')).toHaveText(`2 / ${total}`)
  await page.keyboard.press('ArrowLeft')
  await expect(page.locator('.counter')).toHaveText(`1 / ${total}`)
  // Esc pauses, with the keyboard's labels.
  await page.keyboard.press('Escape')
  await expect(page.locator('.controls.large')).toBeVisible()
  expect(await page.locator('.controls dt').allInnerTexts()).toEqual(['Enter', 'Backspace'])
  await page.keyboard.press('Backspace')
  await expect(page.locator('.counter')).toHaveText(`1 / ${total}`)
})
