import { expect, test, type Page } from '@playwright/test'
import { roundCount, settle, shown, visibleGroups } from './helpers.ts'

// An iPad 11" in landscape. A coarse pointer makes the game start in touch mode.
test.use({ viewport: { width: 1180, height: 820 }, hasTouch: true, isMobile: true })

const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true })
const tap = (page: Page, name: string) => button(page, name).tap()
const counter = (page: Page) => page.locator('.counter')

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test('the start screen and the picker work by tapping', async ({ page }) => {
  await expect(page.locator('.prompt')).toHaveText('Tap to start')
  expect(await page.locator('.controls').evaluate((e) => getComputedStyle(e).visibility)).toBe('hidden')
  await page.locator('h1').tap()
  await expect(page.locator('h2')).toHaveText('Pick your groups')
  await tap(page, 'Back')
  await expect(page.locator('.prompt')).toHaveText('Tap to start')
  await page.locator('h1').tap()

  // Untick all, start is refused, tick one group, start.
  const rows = page.locator('.window .row')
  await expect(page.locator('.focused'), 'no highlight in touch mode').toHaveCount(0)
  await rows.nth(0).tap()
  await expect(page.locator('.box', { hasText: '✓' })).toHaveCount(0)
  await page.locator('.start').tap()
  await expect(page.locator('h2')).toHaveText('Pick your groups')
  await rows.nth(1).tap()
  await expect(page.locator('.box', { hasText: '✓' })).toHaveCount(1)
  await page.locator('.start').tap()
  await expect(counter(page)).toHaveText(`1 / ${visibleGroups[0].rounds.length}`)
})

test('a round by tapping, with a bar that never moves', async ({ page }) => {
  const total = roundCount(visibleGroups)
  await page.locator('h1').tap()
  await page.locator('.start').tap()
  await expect(counter(page)).toHaveText(`1 / ${total}`)

  const bar = () =>
    page.locator('footer button').evaluateAll((bs) => bs.map((b) => JSON.stringify(b.getBoundingClientRect())))
  const still = await bar()
  const unmoved = async (when: string) => expect(await bar(), `the bar moved ${when}`).toEqual(still)
  await expect(button(page, '‹')).toBeDisabled()
  await expect(button(page, 'Hint −')).toBeDisabled()
  const hints = (await page.locator('.hints span').count()) - 1
  // The hints, then the artist.
  for (let i = 0; i <= hints; i++) await tap(page, 'Hint +')
  await expect(button(page, 'Hint +')).toBeDisabled()
  await tap(page, 'Hint −')
  await tap(page, 'Hint +')
  await unmoved('with hints')
  await tap(page, 'Reveal')
  await unmoved('after revealing')
  await expect.poll(() => shown(page, 'section .answer')).toBe(true)
  await expect.poll(() => shown(page, '.stars')).toBe(true)
  await expect(button(page, 'Hint +')).toBeDisabled()
  await tap(page, 'Hide')
  await unmoved('after hiding')
  await expect.poll(() => shown(page, 'section .answer')).toBe(false)
  await tap(page, 'Reveal')
  await tap(page, 'Next')
  await expect(counter(page)).toHaveText(`2 / ${total}`)
  await tap(page, '‹')
  await expect(counter(page)).toHaveText(`1 / ${total}`)
  await tap(page, '›')
  await expect(counter(page)).toHaveText(`2 / ${total}`)

  // Pause, resume, and a new game.
  await tap(page, '⌂')
  await tap(page, 'Resume')
  await expect(counter(page)).toHaveText(`2 / ${total}`)
  await tap(page, '⌂')
  await tap(page, 'New game')
  await expect(page.locator('h2')).toHaveText('Pick your groups')

  // A key press switches to keyboard mode, and a tap back.
  await page.locator('.start').tap()
  await page.keyboard.press('ArrowRight')
  await expect(page.locator('footer button')).toHaveCount(0)
  await page.locator('h2').first().tap()
  await expect(page.locator('footer button')).not.toHaveCount(0)
})

test('the end screen by tapping', async ({ page }) => {
  const count = visibleGroups[0].rounds.length
  await page.locator('h1').tap()
  await page.locator('.window .row').nth(0).tap()
  await page.locator('.window .row').nth(1).tap()
  await page.locator('.start').tap()
  for (let i = 0; i < count; i++) await tap(page, '›')
  await expect(page.locator('h1')).toHaveText('That’s all!')
  await tap(page, 'Back')
  await expect(counter(page)).toHaveText(`${count} / ${count}`)
  await tap(page, '›')
  await tap(page, 'Play again')
  await expect(page.locator('h2')).toHaveText('Pick your groups')
})

/** Where the group list is scrolled to, and which arrows show. */
const listState = (page: Page) =>
  page.evaluate(() => {
    const w = document.querySelector('.window')!
    const step = w.scrollHeight / w.querySelectorAll('.row').length
    const visible = (s: string) => getComputedStyle(document.querySelector(s)!).visibility === 'visible'
    return {
      top: w.scrollTop,
      max: w.scrollHeight - w.clientHeight,
      offRow: Math.abs(w.scrollTop / step - Math.round(w.scrollTop / step)),
      firstVisible: Math.round(w.scrollTop / step),
      up: visible('.above'),
      down: visible('.below'),
    }
  })

// Chrome's synthesized scroll gesture does nothing on Linux without a screen, as
// on GitHub, so this one only runs on the Mac. The next test swipes with plain
// touch events instead.
test('the group list scrolls with a swipe and comes to rest on a whole row', async ({ page }) => {
  test.skip(process.platform === 'linux', 'the synthesized scroll gesture does not scroll on Linux')
  await page.locator('h1').tap()
  const state = () => listState(page)
  const rest = () => page.waitForTimeout(800)
  let s = await state()
  expect(s.max, 'the list is long enough to scroll').toBeGreaterThan(0)
  expect([s.up, s.down]).toEqual([false, true])

  const box = (await page.locator('.window').boundingBox())!
  const cdp = await page.context().newCDPSession(page)
  const swipe = (yDistance: number) =>
    cdp.send('Input.synthesizeScrollGesture', {
      x: Math.round(box.x + box.width / 2),
      y: Math.round(box.y + box.height / 2),
      yDistance,
      gestureSourceType: 'touch',
      speed: 800,
    })

  // About two and a half rows.
  await swipe(-Math.round((box.height / 7) * 2.5))
  await rest()
  s = await state()
  expect(s.top).toBeGreaterThan(0)
  expect(s.offRow, 'rests on a whole row').toBeLessThan(0.05)
  expect([s.up, s.down]).toEqual([true, true])

  // A tap ticks exactly the row under the finger, without scrolling.
  const row = page.locator('.window .row').nth(s.firstVisible).locator('.box')
  const before = await row.innerText()
  await row.tap()
  expect(await row.innerText()).not.toBe(before)
  expect((await state()).top).toBe(s.top)

  // The arrows page to the end and back.
  for (let i = 0; i < 5 && (await state()).down; i++) {
    await page.locator('.below').tap()
    await rest()
  }
  s = await state()
  expect(Math.round(s.top)).toBe(Math.round(s.max))
  expect([s.up, s.down]).toEqual([true, false])
  for (let i = 0; i < 5 && (await state()).up; i++) {
    await page.locator('.above').tap()
    await rest()
  }
  expect((await state()).top).toBe(0)

  // A long swipe flings to the end, and start still works.
  await swipe(-2000)
  await rest()
  s = await state()
  expect(Math.round(s.top)).toBe(Math.round(s.max))
  await settle(page)
  await page.locator('.start').tap()
  await expect(counter(page)).toHaveCount(1)
})

test('a swipe made of single touch events scrolls the list onto a whole row', async ({ page }) => {
  await page.locator('h1').tap()
  const state = () => listState(page)
  let s = await state()
  expect(s.max, 'the list is long enough to scroll').toBeGreaterThan(0)

  // A finger moving up by about two and a half rows, in small steps.
  const box = (await page.locator('.window').boundingBox())!
  const x = Math.round(box.x + box.width / 2)
  const from = Math.round(box.y + box.height * 0.75)
  const distance = Math.round((box.height / 7) * 2.5)
  const cdp = await page.context().newCDPSession(page)
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y: from }] })
  const steps = 10
  for (let i = 1; i <= steps; i++) {
    const y = Math.round(from - (distance * i) / steps)
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y }] })
    await page.waitForTimeout(16)
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })

  await expect.poll(async () => (await state()).top, 'the list scrolled').toBeGreaterThan(0)
  await page.waitForTimeout(800) // until it comes to rest
  s = await state()
  expect(s.offRow, 'rests on a whole row').toBeLessThan(0.05)
  expect([s.up, s.down]).toEqual([true, true])

  // A tap afterwards ticks the row under the finger, without scrolling.
  const row = page.locator('.window .row').nth(s.firstVisible).locator('.box')
  const before = await row.innerText()
  await row.tap()
  expect(await row.innerText()).not.toBe(before)
  expect((await state()).top).toBe(s.top)
})
