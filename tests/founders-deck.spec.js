import { expect, test } from '@playwright/test'

const DECK = '/presentation/founders-deck.html'

const slideHeadings = [
  'Extra Player Community',
  "People don't need another AI lecture. They need a room to build in.",
  'Build first. Local first. Built to last.',
  'ExtraPlayer.ai: one clear front door to Jack In',
  'Two hours from hello to live demos',
  'Every session compounds into the next',
  'Stay lean on Day 1. Monetize with proof.',
  'Practitioner-led: teach 25 minutes, build 60',
  'Clear exit gates every 30 days',
  'Clear ownership so nothing stalls between meetups',
  'Five calls before we leave the table',
  'Owners, dates, and our next check-in',
  'Research behind this deck',
]

const watchErrors = (page) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  return errors
}

const worldRequests = (page) => {
  const hits = []
  page.on('request', (request) => {
    const url = request.url()
    if (/\/index\.html(?:$|\?)/.test(url) || /\/assets\/.+\.js(?:$|\?)/.test(url) || /mark\.svg(?:$|\?)/.test(url)) {
      hits.push(url)
    }
  })
  return hits
}

test('slides 1–13 stay intact and the 3D world stays unloaded until slide 14', async ({ page }) => {
  const errors = watchErrors(page)
  const hits = worldRequests(page)
  await page.goto(DECK)
  await expect(page.locator('#n')).toHaveText('1 / 14')
  await expect(page.locator('#world-frame')).not.toHaveAttribute('src', '../index.html')

  for (let n = 1; n <= 13; n++) {
    await expect(page.locator('.slide.on')).toHaveAttribute('aria-label', `Slide ${n}`)
    await expect(page.locator('.slide.on h1')).toHaveText(slideHeadings[n - 1])
    if (n < 13) await page.locator('#x').click()
  }

  await expect(page.locator('#n')).toHaveText('13 / 14')
  expect(hits).toEqual([])
  await page.locator('#t').click()
  await expect(page.locator('.slide.on .notes')).toBeVisible()
  await expect(page.locator('.slide.on .notes')).toContainText('Every number in the deck traces to one of these pages.')
  expect(errors).toEqual([])
})

test('slide 14 lazy-loads the live 3D world with working full-screen link and deck controls', async ({
  page,
}) => {
  const errors = watchErrors(page)
  await page.goto(`${DECK}#14`)
  await expect(page.locator('#n')).toHaveText('14 / 14')
  await expect(page.locator('#world-full')).toHaveAttribute('href', '../index.html')
  await expect(page.locator('#world-frame')).toHaveAttribute('src', '../index.html')

  const world = page.frameLocator('#world-frame')
  await expect(world.locator('#world')).toBeVisible()
  await expect(world.locator('h1')).toHaveText('Family')
  await expect(page.locator('#world-status')).toBeHidden()
  await expect(world.getByRole('button', { name: 'Mute coffee shop music' })).toBeVisible()

  const frame = await page.locator('#world-frame').boundingBox()
  const nav = await page.locator('nav').boundingBox()
  const bar = await page.locator('.world-bar').boundingBox()
  expect(frame.y).toBeGreaterThanOrEqual(bar.y + bar.height - 1)
  expect(frame.y + frame.height).toBeLessThanOrEqual(nav.y + 2)
  expect(frame.width).toBeGreaterThan(300)

  const mark = await world.locator('.brand img').evaluate((img) => img.complete && img.naturalWidth > 0)
  expect(mark).toBe(true)

  await page.locator('#p').click()
  await expect(page.locator('#n')).toHaveText('13 / 14')
  await expect(page.locator('.slide.on h1')).toHaveText('Research behind this deck')
  await expect(page.locator('#world-frame')).toHaveAttribute('src', 'about:blank')

  await page.keyboard.press('ArrowRight')
  await expect(page.locator('#n')).toHaveText('14 / 14')
  await expect(world.locator('h1')).toHaveText('Family')
  await page.keyboard.press('ArrowLeft')
  await expect(page.locator('#n')).toHaveText('13 / 14')
  await page.keyboard.press('PageDown')
  await expect(page.locator('#n')).toHaveText('14 / 14')
  await page.keyboard.press('n')
  await expect(page.locator('body')).toHaveClass(/shownotes/)
  await page.keyboard.press('PageUp')
  await expect(page.locator('#n')).toHaveText('13 / 14')
  expect(errors).toEqual([])
})

test('keyboard navigation still walks slides 1–14 after the 3D iframe has focus', async ({ page }) => {
  const errors = watchErrors(page)
  await page.goto(`${DECK}#14`)
  const world = page.frameLocator('#world-frame')
  await expect(world.locator('#world')).toBeVisible()
  await world.locator('#mute').click()
  await page.keyboard.press('ArrowLeft')
  await expect(page.locator('#n')).toHaveText('13 / 14')
  await page.keyboard.press('ArrowRight')
  await expect(page.locator('#n')).toHaveText('14 / 14')
  await expect(world.locator('#world')).toBeVisible()
  await world.locator('#mute').click()
  await page.keyboard.press('PageUp')
  await expect(page.locator('#n')).toHaveText('13 / 14')
  await expect(page.locator('#n')).toHaveText('13 / 14')
  expect(errors).toEqual([])
})

test('print styles replace the WebGL iframe with a summary and live link', async ({ page }) => {
  await page.goto(`${DECK}#14`)
  await page.emulateMedia({ media: 'print' })
  await expect(page.locator('.world-print')).toBeVisible()
  await expect(page.locator('.world-print h1')).toHaveText('Explore the Extra Player growth world')
  await expect(page.locator('.world-print a[href="../index.html"]')).toBeVisible()
  await expect(page.locator('#world-frame')).toBeHidden()
  await expect(page.locator('nav')).toBeHidden()
  await expect(page.locator('.slide')).toHaveCount(14)
})

test('slide 14 stays usable on a phone and orbiting does not change slides', async ({ browser, baseURL }) => {
  const page = await browser.newPage({
    baseURL,
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: 'reduce',
  })
  const errors = watchErrors(page)
  await page.goto(`${DECK}#14`)
  await expect(page.locator('#n')).toHaveText('14 / 14')
  const world = page.frameLocator('#world-frame')
  await expect(world.locator('#world')).toBeVisible()
  await expect(world.locator('h1')).toHaveText('Family')

  const frame = await page.locator('#world-frame').boundingBox()
  const nav = await page.locator('nav').boundingBox()
  const full = page.locator('#world-full')
  await expect(full).toBeVisible()
  expect(frame.x).toBeGreaterThanOrEqual(0)
  expect(frame.x + frame.width).toBeLessThanOrEqual(390)
  expect(frame.y + frame.height).toBeLessThanOrEqual(nav.y + 2)
  expect(frame.height).toBeGreaterThan(420)

  const canvas = world.locator('#world')
  const box = await canvas.boundingBox()
  await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2)
  await page.evaluate(
    ({ x1, y1, x2, y2 }) => {
      const fire = (type, x, y) => {
        const target = document.elementFromPoint(x, y) || document.body
        target.dispatchEvent(
          new TouchEvent(type, {
            bubbles: true,
            cancelable: true,
            touches: type === 'touchend' ? [] : [new Touch({ identifier: 1, target, clientX: x, clientY: y })],
            changedTouches: [new Touch({ identifier: 1, target, clientX: x, clientY: y })],
          }),
        )
      }
      fire('touchstart', x1, y1)
      fire('touchend', x2, y2)
    },
    {
      x1: box.x + box.width * 0.72,
      y1: box.y + box.height * 0.48,
      x2: box.x + box.width * 0.28,
      y2: box.y + box.height * 0.52,
    },
  )
  await expect(page.locator('#n')).toHaveText('14 / 14')
  await world.locator('#world').dragTo(world.locator('#world'), {
    sourcePosition: { x: Math.round(box.width * 0.7), y: Math.round(box.height * 0.5) },
    targetPosition: { x: Math.round(box.width * 0.3), y: Math.round(box.height * 0.5) },
  })
  await expect(page.locator('#n')).toHaveText('14 / 14')

  await page.locator('#p').tap()
  await expect(page.locator('#n')).toHaveText('13 / 14')
  await page.locator('#x').tap()
  await expect(page.locator('#n')).toHaveText('14 / 14')
  await page.locator('#t').tap()
  await expect(page.locator('.slide.on .notes')).toBeVisible()
  expect(errors).toEqual([])
  await page.close()
})
