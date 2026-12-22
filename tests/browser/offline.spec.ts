import { readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { expect, test } from '@playwright/test'
import { serveCopy, workerReady } from './helpers.ts'

test('after one visit, the game works offline, also from a folder', async ({ page, context }) => {
  // As on a host that serves the game from a folder.
  const site = await serveCopy('/sub/')
  try {
    await page.goto(site.url)
    await workerReady(page)
    const cached = await page.evaluate(async () => {
      const cache = await caches.open((await caches.keys())[0])
      return (await cache.keys()).map((r) => new URL(r.url).pathname)
    })
    expect(cached).toContain('/sub/')
    expect(cached.some((path) => path.endsWith('.js'))).toBe(true)
    // The manifest and icons for adding to the home screen.
    for (const path of ['manifest.webmanifest', 'apple-touch-icon.png', 'icon-512.png']) {
      expect((await page.request.get(site.url + path)).status(), path).toBe(200)
    }

    await context.setOffline(true)
    for (const url of [site.url, site.url + '?from=homescreen']) {
      await page.goto(url)
      await expect(page.locator('h1')).toHaveText('Quizmas')
    }
    await page.keyboard.press('Enter')
    await page.keyboard.press('Enter')
    await page.keyboard.press('Enter')
    await page.keyboard.press('Enter')
    await expect(page.locator('section .answer').first()).toBeVisible()
  } finally {
    site.close()
  }
})

test('a new deploy replaces the cached game on the next visit', async ({ page, context }) => {
  const site = await serveCopy()
  try {
    await page.goto(site.url)
    await workerReady(page)

    // "Deploy" a new version: a changed page and a new worker version.
    const html = join(site.dir, 'index.html')
    writeFileSync(html, readFileSync(html, 'utf8').replace('<title>Quizmas</title>', '<title>Quizmas v2</title>'))
    const sw = join(site.dir, 'sw.js')
    writeFileSync(sw, readFileSync(sw, 'utf8').replace(/const VERSION = "[^"]*"/, 'const VERSION = "test-v2"'))

    // A visit with a connection installs the new worker, which replaces the cache.
    await page.reload()
    await page.evaluate(() => navigator.serviceWorker.getRegistration().then((r) => r?.update()))
    await page.waitForFunction(async () => {
      const worker = (await navigator.serviceWorker.getRegistration())?.active
      return worker?.state === 'activated' && (await caches.keys()).join() === 'quizmas-test-v2'
    })
    // The game is not reloaded under the player. The next load shows the new version, even offline.
    await expect(page).toHaveTitle('Quizmas')
    await context.setOffline(true)
    const next = await context.newPage()
    await next.goto(site.url)
    await expect(next).toHaveTitle('Quizmas v2')
  } finally {
    site.close()
  }
})
