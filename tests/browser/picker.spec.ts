import { expect, test, type Page } from '@playwright/test'
import { settle, TV_SIZES, visibleGroups } from './helpers.ts'

/** How many rows the list shows at most. Longer lists scroll. */
const VISIBLE = 7

const state = (page: Page) =>
  page.evaluate(() => {
    const r = (e: Element) => e.getBoundingClientRect()
    const w = r(document.querySelector('.window')!)
    const f = document.querySelector('.focused')!
    const rows = [...document.querySelectorAll('.list .row')]
    const seen = rows.filter((e) => r(e).top >= w.top - 1 && r(e).bottom <= w.bottom + 1)
    const vis = (s: string) => getComputedStyle(document.querySelector(s)!).visibility === 'visible'
    const parts = [...document.querySelectorAll('h2, .start, .controls, .more')]
    return {
      focused: f.textContent!.trim(),
      isStart: f.matches('.start'),
      focusedSeen: f.matches('.start') || seen.includes(f),
      seen: seen.length,
      first: seen[0] === rows[0],
      last: seen.at(-1) === rows.at(-1),
      above: vis('.above'),
      below: vis('.below'),
      onScreen: parts.every((e) => r(e).top >= 0 && r(e).bottom <= innerHeight && r(e).left >= 0 && r(e).right <= innerWidth),
    }
  })

async function check(page: Page) {
  await settle(page)
  const s = await state(page)
  expect(s.focusedSeen && s.onScreen, JSON.stringify(s)).toBe(true)
  expect(s.seen).toBe(VISIBLE)
  expect(s.above, 'an arrow when rows are hidden above').toBe(!s.first)
  expect(s.below, 'an arrow when rows are hidden below').toBe(!s.last)
  return s
}

test('a long list scrolls to keep the focused row in view', async ({ page }) => {
  test.skip(visibleGroups.length + 1 <= VISIBLE, 'the song list is too short to scroll')
  await page.goto('/')
  await page.keyboard.press('Enter')
  const rows = visibleGroups.length + 1
  for (const size of TV_SIZES) {
    await page.setViewportSize(size)
    for (let i = 0; i <= rows; i++) {
      expect((await check(page)).isStart).toBe(i === rows)
      await page.keyboard.press('ArrowDown')
    }
    expect((await check(page)).first, 'wraps around to the top').toBe(true)
    await page.keyboard.press('ArrowUp')
    expect((await check(page)).isStart).toBe(true)
    await page.keyboard.press('ArrowDown')
  }
})

test('the list stays put while jumping to the start button and back', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Enter')
  for (let i = 0; i < 6; i++) await page.keyboard.press('ArrowDown')
  const from = await check(page)
  const top = () => page.locator('.list').evaluate((e) => e.getBoundingClientRect().top)
  const listTop = await top()
  await page.keyboard.press('ArrowRight')
  expect((await check(page)).isStart).toBe(true)
  expect(await top()).toBe(listTop)
  await page.keyboard.press('ArrowLeft')
  expect((await check(page)).focused).toBe(from.focused)
  await page.keyboard.press('ArrowRight')
  await page.keyboard.press('Enter')
  await expect(page.locator('.counter')).toHaveCount(1)
})

test('the picker fits on screen', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Enter')
  for (const size of TV_SIZES) {
    await page.setViewportSize(size)
    await settle(page)
    const fits = await page.evaluate(
      () =>
        document.querySelector('.pick')!.scrollHeight <= innerHeight &&
        document.querySelector('.controls')!.getBoundingClientRect().bottom <= innerHeight &&
        document.querySelector('h2')!.getBoundingClientRect().top >= 0,
    )
    expect(fits, `${size.width}x${size.height}`).toBe(true)
  }
})
