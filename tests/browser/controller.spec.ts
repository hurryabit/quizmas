import { expect, test } from '@playwright/test'
import {
  BUTTON,
  CONTROLLERS,
  fakeGamepad,
  groups,
  press,
  replug,
  roundCount,
  shown,
  unlockAll,
} from './helpers.ts'

const total = roundCount(groups)
const keys = (page: import('@playwright/test').Page) => page.locator('.controls dt').allInnerTexts()

test.beforeEach(async ({ page }) => {
  await fakeGamepad(page)
  // All groups, so that the counts match the song list.
  await page.goto('/' + unlockAll)
})

test('the first press of each controller only switches the labels', async ({ page }) => {
  expect(await keys(page)).toEqual(['Enter', 'Backspace', '↓ ↑', '← →', 'Esc'])
  const titleTop = await page.locator('h1').evaluate((e) => e.getBoundingClientRect().top)
  for (const [name, expected] of [
    ['ps3', ['✕', '○', 'Select']],
    ['nintendo', ['B', 'A', '−']],
    ['xbox', ['A', 'B', 'Select']],
  ] as const) {
    await replug(page, CONTROLLERS[name])
    await press(page, BUTTON.a)
    const k = await keys(page)
    expect([k[0], k[1], k[4]], name).toEqual(expected)
    await expect(page.locator('.prompt')).toHaveText('Press any button to start')
    expect(await page.locator('h1').evaluate((e) => e.getBoundingClientRect().top), 'nothing moves').toBe(titleTop)
  }
})

test('groups are picked with A, and → goes to the start button', async ({ page }) => {
  await press(page, BUTTON.a) // detects the controller
  await press(page, BUTTON.a) // opens the picker
  await expect(page.locator('.box', { hasText: '✓' })).toHaveCount(groups.length + 1)
  // Untick all: start is refused.
  await press(page, BUTTON.a)
  await press(page, BUTTON.right)
  await press(page, BUTTON.a)
  await expect(page.locator('h2')).toHaveText('Pick your groups')
  // Back to the list, tick the first group only, and start.
  await press(page, BUTTON.left)
  await press(page, BUTTON.down)
  await press(page, BUTTON.a)
  await press(page, BUTTON.right)
  await press(page, BUTTON.a)
  await expect(page.locator('.counter')).toHaveText(`1 / ${groups[0].rounds.length}`)
})

test('a round shows hints one by one, then the artist, then the answer', async ({ page }) => {
  await press(page, BUTTON.a)
  await press(page, BUTTON.a)
  await press(page, BUTTON.right)
  await press(page, BUTTON.a)
  await expect(page.locator('.counter')).toHaveText(`1 / ${total}`)
  const hintLists = new Set(groups.flatMap((g) => g.rounds.map((r) => JSON.stringify(r.hints))))
  const names = new Set(groups.map((g) => g.name))
  const shownHints = () =>
    page.locator('.hints span').evaluateAll((es) =>
      es.filter((e) => getComputedStyle(e).visibility === 'visible').map((e) => e.textContent),
    )
  const answers = () =>
    page.locator('section .answer, .artist').evaluateAll((es) =>
      es.filter((e) => getComputedStyle(e).visibility === 'visible').map((e) => e.textContent!.trim()),
    )

  for (let i = 1; i <= 4; i++) {
    const clues = await page.locator('.emojis').first().boundingBox()
    expect(await shownHints()).toEqual([])
    await expect.poll(() => shown(page, '.stars')).toBe(false)
    // The round's hints, without the group pill.
    const hintCount = (await page.locator('.hints span').count()) - 1
    for (let n = 1; n <= hintCount; n++) {
      await press(page, BUTTON.down)
      expect(await shownHints()).toHaveLength(n)
    }
    expect(hintLists.has(JSON.stringify(await shownHints()))).toBe(true)
    expect(await answers(), 'no answers yet').toEqual([])
    // One more shows the artist only, and can be taken back.
    await press(page, BUTTON.down)
    expect(await answers()).toHaveLength(1)
    await press(page, BUTTON.up)
    expect(await answers()).toEqual([])
    // Reveal: everything shows, with the group in gold, and nothing moves.
    await press(page, BUTTON.a)
    await expect.poll(() => shown(page, 'section .answer')).toBe(true)
    expect(await page.locator('.emojis').first().boundingBox()).toEqual(clues)
    const hints = await shownHints()
    expect(names.has(hints.at(-1)!)).toBe(true)
    await expect(page.locator('.stars')).toHaveText(/^★{1,3}○{0,2}$/)
    expect([...(await page.locator('.stars').innerText())]).toHaveLength(3)
    await expect(page.locator('.counter')).toHaveText(`${i} / ${total}`)
    // B hides the answer again, and A twice moves on.
    await press(page, BUTTON.b)
    await expect.poll(() => shown(page, 'section .answer')).toBe(false)
    await press(page, BUTTON.a)
    await press(page, BUTTON.a)
  }
  // ← and → skip back and forth.
  await press(page, BUTTON.left)
  await expect(page.locator('.counter')).toHaveText(`4 / ${total}`)
  await press(page, BUTTON.right)
  await expect(page.locator('.counter')).toHaveText(`5 / ${total}`)
})

test('the end screen, pausing and resuming', async ({ page }) => {
  // Only the first group, to reach the end quickly.
  const count = groups[0].rounds.length
  await press(page, BUTTON.a)
  await press(page, BUTTON.a)
  await press(page, BUTTON.a) // untick all
  await press(page, BUTTON.down)
  await press(page, BUTTON.a)
  await press(page, BUTTON.right)
  await press(page, BUTTON.a)
  for (let i = 0; i < count; i++) await press(page, BUTTON.right)
  await expect(page.locator('h1')).toHaveText('That’s all!')
  await expect(page.locator('.prompt')).toHaveText('Press A to play again')
  await press(page, BUTTON.b)
  await expect(page.locator('.counter')).toHaveText(`${count} / ${count}`)

  // Pause, then resume with B or with Home.
  await press(page, BUTTON.down)
  const hints = () => page.locator('.hints span:not(.hidden)').count()
  const before = await hints()
  for (const resume of [BUTTON.b, BUTTON.home]) {
    await press(page, BUTTON.home)
    await expect(page.locator('.controls.large')).toBeVisible()
    expect(await keys(page)).toEqual(['A', 'B'])
    await press(page, resume)
    await expect(page.locator('.counter')).toHaveText(`${count} / ${count}`)
    expect(await hints(), 'resumes where it was').toBe(before)
  }

  // A controller that reconnects while paused must not start a new game.
  await press(page, BUTTON.home)
  await page.evaluate(async () => {
    window.pad = null
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  })
  await press(page, BUTTON.a)
  await expect(page.locator('.controls.large')).toBeVisible()
  // A starts a new game: the picker.
  await press(page, BUTTON.a)
  await expect(page.locator('h2')).toHaveText('Pick your groups')
})
