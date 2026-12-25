import { expect, test } from '@playwright/test'
import { playlist } from '../src/soundtrack.js'

const watchErrors = (page) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  return errors
}

test('playlist defines 10 distinct coffee-shop tracks', async () => {
  expect(playlist).toHaveLength(10)
  expect(new Set(playlist.map((track) => track.id)).size).toBe(10)
  expect(new Set(playlist.map((track) => track.title)).size).toBe(10)
  expect(new Set(playlist.map((track) => track.key)).size).toBe(10)
  expect(new Set(playlist.map((track) => track.tempo)).size).toBe(10)
  expect(new Set(playlist.map((track) => JSON.stringify(track.chords))).size).toBe(10)
  expect(new Set(playlist.map((track) => JSON.stringify(track.melody))).size).toBe(10)
  for (const track of playlist) {
    expect(track.melody.length).toBeGreaterThan(8)
    expect(track.chords.length).toBeGreaterThan(2)
    expect(track.bass.length).toBe(track.chords.length)
  }
})

test('mute button toggles cleanly on desktop with no console errors', async ({ page }) => {
  const errors = watchErrors(page)
  await page.goto('/')
  const mute = page.locator('#mute')
  await expect(mute).toBeVisible()
  await expect(mute).toHaveAttribute('aria-pressed', 'false')
  await expect(mute).toHaveAttribute('aria-label', 'Mute coffee shop music')
  await mute.click()
  await expect(mute).toHaveAttribute('aria-pressed', 'true')
  await expect(mute).toHaveAttribute('aria-label', 'Unmute coffee shop music')
  await expect(page.locator('body')).toHaveAttribute('data-music', 'muted')
  await mute.click()
  await expect(mute).toHaveAttribute('aria-pressed', 'false')
  await expect(mute).toHaveAttribute('aria-label', 'Mute coffee shop music')
  await expect(page.locator('#world')).toBeVisible()
  await expect(page.locator('h1')).toHaveText('Family')
  expect(errors).toEqual([])
})

test('mute button works on a phone without console errors', async ({ browser, baseURL }) => {
  const page = await browser.newPage({
    baseURL,
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: 'reduce',
  })
  const errors = watchErrors(page)
  await page.goto('/')
  const mute = page.locator('#mute')
  await expect(mute).toBeVisible()
  const box = await mute.boundingBox()
  expect(box.x + box.width).toBeLessThanOrEqual(390)
  await mute.tap()
  await expect(mute).toHaveAttribute('aria-pressed', 'true')
  await mute.tap()
  await expect(mute).toHaveAttribute('aria-pressed', 'false')
  await page.locator('#pitch-open').tap()
  await expect(page.locator('#pitch')).toBeVisible()
  await page.locator('#pitch-close').tap()
  await expect(page.locator('h1')).toHaveText('Family')
  expect(errors).toEqual([])
  await page.close()
})
