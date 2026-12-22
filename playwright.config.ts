import { defineConfig } from '@playwright/test'

// Browser tests in tests/browser, in two projects:
//   e2e     every screen and input, on a sample of rounds (npm run test:e2e)
//   layout  every round at every TV and iPad size (npm run test:layout)
// They use the Google Chrome installed on this machine, so there is no browser
// to download.

export const PREVIEW = 'http://localhost:4173/'
export const DEV = 'http://localhost:5174/'

export default defineConfig({
  testDir: 'tests/browser',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    channel: 'chrome',
    baseURL: PREVIEW,
    viewport: { width: 1920, height: 1080 },
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'e2e', testIgnore: /layout\.spec\.ts/ },
    // Plays hundreds of rounds per screen size.
    { name: 'layout', testMatch: /layout\.spec\.ts/, timeout: 10 * 60_000 },
  ],
  webServer: [
    {
      // The built game, as deployed.
      command: 'npm run build && npx vite preview --port 4173 --strictPort',
      url: PREVIEW,
      reuseExistingServer: false,
      timeout: 120_000,
    },
    {
      // For checking what development shows. Runs next to your own `npm run dev`.
      command: 'npx vite --port 5174 --strictPort --bypass-lock',
      url: DEV,
      reuseExistingServer: false,
    },
  ],
})
