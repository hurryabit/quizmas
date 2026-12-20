import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative URLs, so the build works at a domain root and under a subpath.
  base: './',
  plugins: [svelte()],
})
