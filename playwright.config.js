import { defineConfig } from '@playwright/test'

const port = process.env.PORT || '4173'
const baseURL = `http://127.0.0.1:${port}`

export default defineConfig({
  testDir: 'tests',
  timeout: 60_000,
  use: {
    baseURL,
    reducedMotion: 'reduce',
    launchOptions: {
      executablePath: process.env.CHROME_BIN,
      args: ['--enable-unsafe-swiftshader'],
    },
  },
  webServer: {
    command: 'npm run preview -- --strictPort',
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
})
