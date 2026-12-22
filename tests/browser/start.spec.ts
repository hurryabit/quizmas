import { expect, test, type Page } from '@playwright/test'
import { IPAD_SIZES, settle, TV_SIZES } from './helpers.ts'

/** Parts of the start screen that are off screen, overlap, or sit under the lights. */
const startProblems = (page: Page) =>
  page.evaluate(() => {
    const visible = (e: Element) => getComputedStyle(e).visibility !== 'hidden' && e.getBoundingClientRect().height > 0
    const named = (s: string) =>
      [...document.querySelectorAll(s)].filter(visible).map((e) => ({ r: e.getBoundingClientRect(), name: e.className || e.tagName }))
    const bad: string[] = []
    for (const { r, name } of named('main > *, .repo, .title > *, .clues > *')) {
      if (r.top < 0 || r.bottom > innerHeight || r.left < 0 || r.right > innerWidth) bad.push('off screen: ' + name)
    }
    const parts = named('main > *, .repo')
    for (let i = 0; i < parts.length; i++) {
      for (let j = i + 1; j < parts.length; j++) {
        const [a, b] = [parts[i].r, parts[j].r]
        if (a.left < b.right && b.left < a.right && a.top < b.bottom - 1 && b.top < a.bottom - 1) {
          bad.push(`overlap: ${parts[i].name} / ${parts[j].name}`)
        }
      }
    }
    const lights = document.querySelector('.lights')!.getBoundingClientRect().bottom
    if (document.querySelector('.title')!.getBoundingClientRect().top < lights) bad.push('title under the lights')
    return bad
  })

test.describe('on a TV or laptop', () => {
  test('the start screen fits, also paused', async ({ page }) => {
    await page.goto('/')
    for (const size of TV_SIZES) {
      await page.setViewportSize(size)
      await settle(page)
      expect(await startProblems(page), `${size.width}x${size.height}`).toEqual([])
    }
    // Paused, with the large controls.
    await page.keyboard.press('Enter')
    await page.keyboard.press('Enter')
    await page.keyboard.press('Enter')
    await page.keyboard.press('Escape')
    await expect(page.locator('.controls.large')).toBeVisible()
    for (const size of TV_SIZES) {
      await page.setViewportSize(size)
      await settle(page)
      expect(await startProblems(page), `paused at ${size.width}x${size.height}`).toEqual([])
    }
  })

  test('the title is a solved two-song round', async ({ page }) => {
    await page.goto('/')
    await expect(page.locator('.title .answer')).toHaveText(['Music Quiz', 'Christmas'])
    await expect(page.locator('.title h1')).toHaveText('Quizmas')
    await expect(page.locator('.title .sign')).toHaveText('+')
  })

  test('the repo link sits below the controls, only on the start screen', async ({ page }) => {
    await page.goto('/')
    const link = page.locator('a.repo')
    await expect(link).toHaveAttribute('href', 'https://github.com/hurryabit/quizmas')
    for (const size of TV_SIZES) {
      await page.setViewportSize(size)
      await settle(page)
      const box = (await link.boundingBox())!
      const controls = (await page.locator('.controls').boundingBox())!
      expect(box.y + box.height).toBeLessThanOrEqual(size.height)
      expect(controls.y + controls.height, `link overlaps the controls at ${size.width}x${size.height}`).toBeLessThanOrEqual(box.y)
    }
    await page.keyboard.press('Enter')
    await expect(link).toHaveCount(0)
  })

  test('the mouse pointer shows while moving, and hides after 3 seconds', async ({ page }) => {
    await page.clock.install()
    await page.goto('/')
    const cursor = (selector: string) => page.locator(selector).first().evaluate((e) => getComputedStyle(e).cursor)
    expect(await cursor('main'), 'hidden at first').toBe('none')
    expect(await cursor('.repo')).toBe('none')
    await page.mouse.move(300, 300)
    await page.mouse.move(320, 310)
    expect(await cursor('main'), 'shown while moving').toBe('auto')
    const link = (await page.locator('.repo').boundingBox())!
    await page.mouse.move(link.x + link.width / 2, link.y + link.height / 2)
    expect(await cursor('.repo'), 'a hand over the link').toBe('pointer')
    await page.clock.runFor(2000)
    expect(await cursor('main'), 'still shown after 2 seconds').toBe('auto')
    await page.clock.runFor(1100)
    expect(await cursor('main'), 'hidden after 3 seconds').toBe('none')
    expect(await cursor('.repo')).toBe('none')
    // A click without moving still works, and keeps the pointer hidden.
    await page.mouse.move(400, 300)
    await page.clock.runFor(3100)
    await page.mouse.down()
    await page.mouse.up()
    await expect(page.locator('.picker')).toBeVisible()
    expect(await cursor('main')).toBe('none')
    // Changing the page under a still pointer does not show it either.
    await page.keyboard.press('ArrowDown')
    expect(await cursor('main')).toBe('none')
  })
})

test.describe('on an iPad', () => {
  test.use({ hasTouch: true, isMobile: true })

  test('the start screen fits', async ({ page }) => {
    await page.goto('/')
    for (const size of IPAD_SIZES) {
      await page.setViewportSize(size)
      await settle(page)
      expect(await startProblems(page), `${size.width}x${size.height}`).toEqual([])
    }
  })
})
