import { cpSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { tmpdir } from 'node:os'
import { extname, join } from 'node:path'
import type { Page } from '@playwright/test'
import type { Group } from '../../src/types.ts'

const root = new URL('../../', import.meta.url).pathname

/** The song list as it is on disk. */
export const groups: Group[] = JSON.parse(readFileSync(join(root, 'src/songs.json'), 'utf8')).groups

/** Every word that unlocks a hidden group. */
export const hiddenWords = [...new Set(groups.flatMap((g) => (g.unlock ? [g.unlock] : [])))]

/** A link query that unlocks every hidden group, so that tests see all rounds. */
export const unlockAll = hiddenWords.length
  ? '?' + hiddenWords.map((w) => `unlock=${encodeURIComponent(w)}`).join('&')
  : ''

export const visibleGroups = groups.filter((g) => !g.unlock)
export const roundCount = (list: Group[]) => list.reduce((sum, g) => sum + g.rounds.length, 0)

// Screen sizes, landscape: laptops and a TV, then iPad 11", 10.2", 9.7",
// Pro 12.9" and Air 10.9".
export const TV_SIZES = [
  { width: 1920, height: 1080 },
  { width: 1440, height: 900 },
  { width: 1512, height: 800 },
]
export const IPAD_SIZES = [
  { width: 1180, height: 820 },
  { width: 1080, height: 810 },
  { width: 1024, height: 768 },
  { width: 1366, height: 1024 },
  { width: 1194, height: 834 },
]

export const CONTROLLERS = {
  xbox: 'Xbox Wireless Controller (STANDARD GAMEPAD Vendor: 045e Product: 02fd)',
  ps3: 'PLAYSTATION(R)3 Controller (STANDARD GAMEPAD Vendor: 054c Product: 0268)',
  nintendo: 'Pro Controller (STANDARD GAMEPAD Vendor: 057e Product: 2009)',
}

/** Buttons of the W3C standard gamepad layout. */
export const BUTTON = { a: 0, b: 1, home: 8, up: 12, down: 13, left: 14, right: 15 }

declare global {
  interface Window {
    pad: Gamepad | null
    padId: string
    press: (button: number) => Promise<void>
  }
}

/** Fakes a connected controller. Call before the page loads. */
export async function fakeGamepad(page: Page, id = CONTROLLERS.xbox) {
  await page.addInitScript((id) => {
    const frames = (n: number) =>
      new Promise<void>((resolve) => {
        const f = () => (n-- ? requestAnimationFrame(f) : resolve())
        f()
      })
    window.pad = null
    window.padId = id
    navigator.getGamepads = () => [window.pad]
    window.press = async (button) => {
      const set = (pressed: boolean) =>
        (window.pad = {
          id: window.padId,
          index: 0,
          mapping: 'standard',
          buttons: Array.from({ length: 17 }, (_, i) => ({ pressed: pressed && i === button })),
        } as unknown as Gamepad)
      set(true)
      await frames(5)
      set(false)
      await frames(3)
    }
  }, id)
}

/** Presses and releases a controller button. */
export const press = (page: Page, button: number) => page.evaluate((b) => window.press(b), button)

/** Unplugs the controller and plugs in another one. */
export const replug = (page: Page, id: string) =>
  page.evaluate(async (id) => {
    window.pad = null
    window.padId = id
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  }, id)

/** Waits for animations and the next two frames, so that layout has settled. */
export const settle = (page: Page) =>
  page.evaluate(async () => {
    await Promise.all(document.getAnimations().map((a) => a.finished))
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
  })

/**
 * Whether the last element matching `selector` is visible, by its computed style.
 * The last `section .answer` is a song title in both kinds of round, while the
 * first one may be the artist, which the last hint already shows.
 */
export const shown = (page: Page, selector: string) =>
  page.locator(selector).last().evaluate((e) => getComputedStyle(e).visibility === 'visible')

/** Everything wrong with the layout of the round on screen. Empty when it is fine. */
export function roundProblems(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const rect = (e: Element) => e.getBoundingClientRect()
    const all = (s: string) => [...document.querySelectorAll(s)]
    const one = (s: string) => document.querySelector(s)
    const overlaps = (a: DOMRect, b: DOMRect) =>
      a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom
    const bad: string[] = []

    for (const e of all('section .answer, .artist, .hints')) {
      if (e.scrollWidth > e.clientWidth + 1) bad.push('too wide: ' + e.textContent?.trim())
    }
    for (const e of all('section .answer')) {
      const range = document.createRange()
      range.selectNodeContents(e)
      const slack = 0.2 * parseFloat(getComputedStyle(e).fontSize)
      if (range.getBoundingClientRect().height > rect(e).height + slack) bad.push('too tall: ' + e.textContent?.trim())
    }
    const emojis = all('section .emojis span').map(rect)
    if (emojis[0].left < 0 || emojis.at(-1)!.right > innerWidth) bad.push('emojis off screen')
    const sign = one('.sign')
    const first = one('section')!.querySelectorAll('.emojis span').length
    if (sign && (emojis[first - 1].right > rect(sign).left || emojis[first].left < rect(sign).right)) {
      bad.push('sign overlaps the emojis')
    }
    if (rect(one('h2')!).top < rect(one('.lights')!).bottom) bad.push('label under the lights')
    const hints = rect(one('.hints')!)
    if (hints.bottom > innerHeight) bad.push('hints off screen')
    const footer = rect(one('footer')!)
    if (footer.bottom > innerHeight + 1) bad.push('footer off screen')
    if (hints.bottom > footer.top + 1) bad.push('hints over the footer')
    const corner = rect(one('.corner')!)
    if (corner.right > innerWidth || corner.bottom > innerHeight) bad.push('corner off screen')
    for (const e of all('.hints span, section .answer, .artist')) {
      if (overlaps(rect(e), corner)) bad.push('corner overlaps ' + e.textContent?.trim())
    }
    for (const b of all('footer button')) {
      const r = rect(b)
      if (r.left < 0 || r.right > innerWidth) bad.push('button off screen: ' + b.textContent)
      if (overlaps(r, corner)) bad.push('button overlaps the corner: ' + b.textContent)
      if (r.height < 44) bad.push('button too small to tap: ' + b.textContent)
    }
    const artist = one('.artist')
    if (artist && Math.max(...all('section .answer').map((a) => rect(a).bottom)) > rect(artist).top + 1) {
      bad.push('answers overlap the artist')
    }
    return bad
  })
}

/** Texts that had to shrink to fit, with how much: 1 is full size. */
export const shrunk = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>('[style*="--fit"]')]
      .map((e) => ({ fit: Number(e.style.getPropertyValue('--fit')), text: e.textContent!.trim().replace(/\s+/g, ' ') }))
      .filter((f) => f.fit < 1),
  )

/**
 * Serves a copy of the built game from `base`, like a host serving it from a
 * folder. The copy can be changed, like a new deploy, without touching dist.
 */
export async function serveCopy(base = '/') {
  const dir = mkdtempSync(join(tmpdir(), 'quizmas-'))
  cpSync(join(root, 'dist'), dir, { recursive: true })
  const types: Record<string, string> = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.webmanifest': 'application/manifest+json',
  }
  const server = createServer(async (req, res) => {
    const path = (req.url ?? '').split('?')[0]
    try {
      if (!path.startsWith(base)) throw new Error('outside the folder')
      const file = path.slice(base.length).replace(/^$|\/$/, 'index.html')
      res.setHeader('content-type', types[extname(file)] ?? 'application/octet-stream')
      // Like a real host: browsers check back before using a stored copy.
      res.setHeader('cache-control', 'no-cache')
      res.end(await readFile(join(dir, file)))
    } catch {
      res.statusCode = 404
      res.end()
    }
  })
  await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
  const { port } = server.address() as { port: number }
  return {
    url: `http://127.0.0.1:${port}${base}`,
    dir,
    close: () => {
      server.close()
      // Kept-alive browser connections would keep the test worker from exiting.
      server.closeAllConnections()
      rmSync(dir, { recursive: true, force: true })
    },
  }
}

/** Waits until the service worker has taken over the page. */
export const workerReady = (page: Page) =>
  page.evaluate(async () => {
    await navigator.serviceWorker.ready
    if (!navigator.serviceWorker.controller) {
      await new Promise((resolve) => navigator.serviceWorker.addEventListener('controllerchange', resolve, { once: true }))
    }
    // `ready` already resolves while the worker is still activating.
    const worker = navigator.serviceWorker.controller!
    if (worker.state !== 'activated') {
      await new Promise((resolve) =>
        worker.addEventListener('statechange', () => worker.state === 'activated' && resolve(null)),
      )
    }
  })
