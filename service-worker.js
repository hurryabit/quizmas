// Keeps the game playable offline. The build fills in VERSION and FILES (see
// vite.config.ts) and serves this as sw.js next to index.html.
//
// Everything is served from the cache. A new deploy is picked up on the next
// visit with a connection: the new worker caches the new files and takes over,
// and the page shows the new version after its next reload.

const VERSION = '__VERSION__'
const FILES = __FILES__
const CACHE = `quizmas-${VERSION}`

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(FILES))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => key.startsWith('quizmas-') && key !== CACHE).map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE)
      // Every page of the game is index.html, cached under './'.
      const key = request.mode === 'navigate' ? new URL('./', location.href).href : request
      // Ignore Vary: module scripts send an Origin header that the cached requests lacked.
      return (await cache.match(key, { ignoreSearch: true, ignoreVary: true })) ?? fetch(request)
    })(),
  )
})
