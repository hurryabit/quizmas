import { expect, test, type Page } from '@playwright/test'
import { DEV } from '../../playwright.config.ts'
import { groups, hiddenWords, roundCount, visibleGroups } from './helpers.ts'

const hidden = groups.find((g) => g.unlock)
/** The groups a word unlocks: one word may unlock several. */
const unlockedBy = (word: string) => groups.filter((g) => g.unlock === word)

/** Opens the picker and lists the group names in it. */
async function groupNames(page: Page) {
  await page.locator('h1').waitFor()
  await page.keyboard.press('Enter')
  return page.locator('.window .row .name').allInnerTexts()
}

test('a hidden group only shows with ?unlock=, stays unlocked, and ?lock hides it', async ({ page }) => {
  test.skip(!hidden, 'the song list has no hidden group')
  const { name, unlock, rounds } = hidden!
  const all = unlockedBy(unlock!)
  const allCount = () => page.locator('.window .row').first().locator('span').last().innerText()

  await page.goto('/')
  expect(await groupNames(page), 'hidden by default').not.toContain(name)
  expect(Number(await allCount())).toBe(roundCount(visibleGroups))

  await page.goto(`/?unlock=${unlock}&from=elsewhere`)
  expect(await groupNames(page)).toEqual(expect.arrayContaining(all.map((g) => g.name)))
  expect(Number(await allCount())).toBe(roundCount(visibleGroups) + roundCount(all))
  expect(await page.evaluate(() => location.search), 'the word leaves the address bar, the rest stays').toBe(
    '?from=elsewhere',
  )

  await page.goto('/')
  expect(await groupNames(page), 'remembered without the link').toContain(name)

  // Its rounds get dealt: start with only that group ticked.
  await page.keyboard.press(' ') // untick all
  const row = (await page.locator('.window .row .name').allInnerTexts()).indexOf(name)
  for (let i = 0; i < row; i++) await page.keyboard.press('ArrowDown')
  await page.keyboard.press(' ')
  await page.keyboard.press('Enter')
  await page.keyboard.press('Enter')
  await expect(page.locator('.counter')).toHaveText(`1 / ${rounds.length}`)

  await page.goto('/?lock')
  const none = (names: string[]) => names.filter((n) => all.some((g) => g.name === n))
  expect(none(await groupNames(page)), 'hidden again').toEqual([])
  await page.goto('/')
  expect(none(await groupNames(page)), 'and stays hidden').toEqual([])
})

test('several groups unlock at once, and ?lock&unlock= starts over with one', async ({ page }) => {
  test.skip(hiddenWords.length < 2, 'the song list has fewer than two hidden words')
  const [a, b] = hiddenWords
  const namesOf = (word: string) => unlockedBy(word).map((g) => g.name)
  await page.goto(`/?unlock=${a}&unlock=${b}`)
  const names = await groupNames(page)
  expect(names).toEqual(expect.arrayContaining([...namesOf(a), ...namesOf(b)]))
  await page.goto(`/?lock&unlock=${b}`)
  const after = await groupNames(page)
  expect(after.filter((n) => namesOf(a).includes(n))).toEqual([])
  expect(after).toEqual(expect.arrayContaining(namesOf(b)))
})

test('development shows every hidden group, marked with its word', async ({ page }) => {
  test.skip(!hidden, 'the song list has no hidden group')
  await page.goto(DEV)
  const marked = (await groupNames(page)).filter((name) => name.includes('?unlock='))
  expect(marked).toHaveLength(groups.filter((g) => g.unlock).length)
  await expect(page.locator('.problems'), 'the song list has no problems').toHaveCount(0)
})
