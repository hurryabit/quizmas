// Plays every round, hidden groups included, at every TV and iPad size, and
// checks the layout with the answer showing. Run it after changing the songs:
//   npm run test:layout
import { expect, test, type Page } from '@playwright/test'
import { groups, IPAD_SIZES, roundCount, roundProblems, settle, shrunk, TV_SIZES, unlockAll } from './helpers.ts'

const total = roundCount(groups)

/** Text may shrink to fit, but not below this. */
const SMALLEST = 0.5

/** Titles longer than any real one, to check what still fits. */
const LONG = ["It's the End of the World as We Know It (And I Feel Fine)", "Rockin' Around the Xmas Tree"]

async function sweep(page: Page, next: () => Promise<void>) {
  await expect(page.locator('.counter')).toHaveText(`1 / ${total}`)
  const problems: string[] = []
  const smallest = new Map<string, number>()
  for (let i = 1; i <= total; i++) {
    await next() // reveal
    await settle(page)
    for (const problem of await roundProblems(page)) problems.push(`round ${i}: ${problem}`)
    for (const { text, fit } of await shrunk(page)) smallest.set(text, Math.min(fit, smallest.get(text) ?? 1))
    await next() // on to the next round
  }
  await expect(page.locator('h1')).toHaveText('That’s all!')
  const report = [...smallest].sort((a, b) => a[1] - b[1])
  test.info().annotations.push({
    type: 'shrunk most',
    description: report.slice(0, 5).map(([text, fit]) => `${Math.round(fit * 100)}% ${text}`).join('; ') || 'nothing',
  })
  expect(problems).toEqual([])
  expect(report.filter(([, fit]) => fit < SMALLEST), 'texts shrunk too far').toEqual([])
}

/** Puts very long titles into a two-song round, and checks that they still fit. */
async function longTitles(page: Page, forward: () => Promise<void>, reveal: () => Promise<void>) {
  while ((await page.locator('.artist').count()) === 0) await forward()
  await reveal()
  await page.evaluate((titles) => {
    document.querySelectorAll('section .answer').forEach((answer, i) => {
      answer.querySelector('.fit')!.textContent = titles[i]
      answer.classList.toggle('long', titles[i].length > 32)
    })
  }, LONG)
  // Fitting happens on resize, so nudge the size.
  const size = page.viewportSize()!
  await page.setViewportSize({ ...size, width: size.width - 1 })
  await page.setViewportSize(size)
  await settle(page)
  expect(await roundProblems(page)).toEqual([])
}

for (const size of TV_SIZES) {
  test.describe(`TV ${size.width}x${size.height}`, () => {
    test.use({ viewport: size })

    test('every round fits', async ({ page }) => {
      await page.goto('/' + unlockAll)
      for (let i = 0; i < 3; i++) await page.keyboard.press('Enter') // picker, start button, start
      await sweep(page, () => page.keyboard.press('Enter'))
    })

    test('very long titles fit', async ({ page }) => {
      await page.goto('/' + unlockAll)
      for (let i = 0; i < 3; i++) await page.keyboard.press('Enter')
      await longTitles(page, () => page.keyboard.press('ArrowRight'), () => page.keyboard.press('Enter'))
    })
  })
}

for (const size of IPAD_SIZES) {
  test.describe(`iPad ${size.width}x${size.height}`, () => {
    test.use({ viewport: size, hasTouch: true, isMobile: true })
    const button = (page: Page, name: string) => page.getByRole('button', { name, exact: true })

    test('every round fits', async ({ page }) => {
      await page.goto('/' + unlockAll)
      await page.locator('h1').tap()
      await page.locator('.start').tap()
      // Reveal and Next are the same button.
      await sweep(page, () => page.locator('footer button.primary').tap())
    })

    test('very long titles fit', async ({ page }) => {
      await page.goto('/' + unlockAll)
      await page.locator('h1').tap()
      await page.locator('.start').tap()
      await longTitles(page, () => button(page, '›').tap(), () => button(page, 'Reveal').tap())
    })
  })
}
