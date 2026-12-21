import { svelte } from '@sveltejs/vite-plugin-svelte'
import { createHash } from 'node:crypto'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { defineConfig, type Plugin } from 'vite'

/**
 * Emits sw.js, the service worker that keeps the game playable offline, with
 * the list of files to cache and a version that changes whenever they do.
 */
function serviceWorker(): Plugin {
  // Next to this file, wherever the build runs from.
  const template = new URL('./service-worker.js', import.meta.url)
  let publicDir: string | false = false
  return {
    name: 'quizmas-service-worker',
    apply: 'build',
    // After Vite has added index.html, so that the version covers it too.
    enforce: 'post',
    configResolved(config) {
      publicDir = config.publicDir
    },
    generateBundle(_, bundle) {
      const hash = createHash('sha256')
      const files = ['./']
      for (const [name, output] of Object.entries(bundle).sort(([a], [b]) => a.localeCompare(b))) {
        hash.update(name).update(output.type === 'chunk' ? output.code : output.source)
        // index.html is cached as './': some hosts redirect index.html to the folder.
        if (name !== 'index.html') files.push(`./${name}`)
      }
      // Files from public/ are copied as they are, outside the bundle.
      const dir = publicDir
      if (dir && existsSync(dir)) {
        for (const name of readdirSync(dir).sort()) {
          hash.update(name).update(readFileSync(join(dir, name)))
          files.push(`./${name}`)
        }
      }
      const source = readFileSync(template, 'utf8')
        .replace("'__VERSION__'", JSON.stringify(hash.digest('hex').slice(0, 12)))
        .replace('__FILES__', JSON.stringify(files))
      this.emitFile({ type: 'asset', fileName: 'sw.js', source })
    },
  }
}

export default defineConfig({
  // Relative URLs, so the build works at a domain root and under a subpath.
  base: './',
  plugins: [svelte(), serviceWorker()],
})
