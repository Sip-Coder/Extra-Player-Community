import { expect, test } from '@playwright/test'
import { stages } from '../src/stages.js'
import { slides } from '../src/deck.js'

const watchErrors = (page) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  return errors
}

const journeyStops = stages.flatMap((stage, stageIndex) =>
  stage.stories.map(([title], storyIndex) => ({
    stageIndex,
    storyIndex,
    title,
    stageName: stage.name,
    localTotal: stage.stories.length,
  })),
)

test('full journey is 21 story pins across all five stages', async () => {
  expect(stages.map((stage) => stage.stories.length)).toEqual([3, 3, 4, 5, 6])
  expect(journeyStops).toHaveLength(21)
  expect(journeyStops[0].stageName).toBe('Family')
  expect(journeyStops[3].stageName).toBe('Tribe')
  expect(journeyStops.at(-1).stageName).toBe('Nation')
})

test('full-presentation autoplay tours every pin from Family through Nation', async ({ page }) => {
  test.setTimeout(120_000)
  const errors = watchErrors(page)
  await page.clock.install()
  await page.goto('/')
  await expect(page.getByRole('button', { name: 'Play scenario' })).toBeVisible()
  await page.getByRole('button', { name: 'Play full journey' }).click()

  for (let step = 0; step < journeyStops.length; step++) {
    const stop = journeyStops[step]
    await expect(page.locator('#panel .eyebrow')).toContainText(stop.stageName)
    await expect(page.locator('#panel .eyebrow')).toContainText(`Scene ${step + 1} / 21`)
    await expect(page.locator('#panel')).toContainText(
      `${stop.stageName} Story ${stop.storyIndex + 1} / ${stop.localTotal} · ${step + 1} / 21`,
    )
    await expect(page.locator('#panel h2')).toHaveText(stop.title)
    await expect(page.locator('.pin.active')).toHaveAccessibleName(stop.title)
    await expect(page.getByRole('button', { name: stop.stageName, exact: true })).toHaveAttribute(
      'aria-current',
      'step',
    )
    if (step < journeyStops.length - 1) await page.clock.runFor(11_500)
  }

  await expect(page.locator('#panel .eyebrow')).toContainText('Nation')
  await expect(page.locator('#panel .eyebrow')).toContainText('Scene 21 / 21')
  await page.clock.runFor(11_500)
  await expect(page.locator('#panel .eyebrow')).toContainText('Complete')
  await expect(page.locator('#panel h2')).toHaveText('Full journey')
  await page.locator('#close').click()
  await expect(page.locator('h1')).toHaveText('Nation')
  expect(errors).toEqual([])
})

test('full journey can pause, resume, and still leaves single-stage autoplay intact', async ({
  page,
}) => {
  const errors = watchErrors(page)
  await page.clock.install()
  await page.goto('/')
  await page.getByRole('button', { name: 'Play full journey' }).click()
  await expect(page.locator('#panel .eyebrow')).toContainText('Scene 1 / 21')
  await page.locator('#toggle').click()
  await expect(page.locator('#toggle')).toHaveText('Resume')
  await page.clock.runFor(11_500)
  await expect(page.locator('#panel .eyebrow')).toContainText('Scene 1 / 21')
  await page.locator('#toggle').click()
  await expect(page.locator('#toggle')).toHaveText('Pause')
  await page.locator('#forward').click()
  await page.locator('#forward').click()
  await expect(page.locator('#panel .eyebrow')).toContainText('Family')
  await expect(page.locator('#panel .eyebrow')).toContainText('Scene 3 / 21')
  await page.clock.runFor(11_500)
  await expect(page.locator('#panel .eyebrow')).toContainText('Tribe')
  await expect(page.locator('#panel .eyebrow')).toContainText('Scene 4 / 21')
  await expect(page.locator('.pin.active')).toHaveAccessibleName(stages[1].stories[0][0])
  await page.locator('#close').click()
  await expect(page.locator('h1')).toHaveText('Tribe')

  await page.getByRole('button', { name: 'Family', exact: true }).click()
  await page.locator('#play').click()
  await expect(page.locator('#panel .eyebrow')).toContainText('Scene 1 / 3')
  await page.clock.runFor(11_500)
  await expect(page.locator('#panel .eyebrow')).toContainText('Scene 2 / 3')
  await page.clock.runFor(11_500)
  await expect(page.locator('#panel .eyebrow')).toContainText('Scene 3 / 3')
  await page.clock.runFor(11_500)
  await expect(page.locator('#panel .eyebrow')).toContainText('Complete')
  await page.locator('#close').click()
  await expect(page.locator('h1')).toHaveText('Family')
  expect(errors).toEqual([])
})

test('full journey and pitch autoplay work on a phone without console errors', async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({
    baseURL,
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: 'reduce',
  })
  const errors = watchErrors(page)
  await page.clock.install()
  await page.goto('/')
  const journey = page.getByRole('button', { name: 'Play full journey' })
  await expect(journey).toBeVisible()
  const box = await journey.boundingBox()
  expect(box.x).toBeGreaterThanOrEqual(0)
  expect(box.x + box.width).toBeLessThanOrEqual(390)
  await journey.tap()
  await expect(page.locator('#panel .eyebrow')).toContainText('Family')
  await expect(page.locator('#panel .eyebrow')).toContainText('Scene 1 / 21')
  await page.clock.runFor(11_500)
  await page.clock.runFor(11_500)
  await page.clock.runFor(11_500)
  await expect(page.locator('#panel .eyebrow')).toContainText('Tribe')
  await expect(page.locator('#panel .eyebrow')).toContainText('Scene 4 / 21')
  await page.locator('#toggle').tap()
  await expect(page.locator('#toggle')).toHaveText('Resume')
  await page.locator('#close').tap()
  await page.getByRole('button', { name: 'Family', exact: true }).tap()
  await expect(page.locator('h1')).toHaveText('Family')

  await page.locator('#pitch-open').tap()
  await expect(page.locator('#pitch-auto')).toBeVisible()
  await page.locator('#pitch-auto').tap()
  await expect(page.locator('#pitch-auto')).toHaveAttribute('aria-pressed', 'true')
  await page.clock.runFor(18_000)
  await expect(page.locator('#pitch-indicator')).toHaveText('2 / 12')
  await expect(page.locator('#pitch-title')).toHaveText(slides[1].title)
  await page.locator('#pitch-auto').tap()
  await expect(page.locator('#pitch-auto')).toHaveAttribute('aria-pressed', 'false')
  await page.locator('#pitch-close').tap()
  await expect(page.locator('h1')).toHaveText('Family')
  expect(errors).toEqual([])
  await page.close()
})

test('pitch deck autoplay advances all 12 slides with synced stage cues', async ({ page }) => {
  const errors = watchErrors(page)
  await page.clock.install()
  await page.goto('/')
  await page.locator('#pitch-open').click()
  await expect(page.locator('#pitch-auto')).toHaveAttribute('aria-label', 'Autoplay pitch deck')
  await page.locator('#pitch-auto').click()
  await expect(page.locator('#pitch-auto')).toHaveAttribute('aria-pressed', 'true')

  for (let i = 1; i < slides.length; i++) {
    await page.clock.runFor(18_000)
    await expect(page.locator('#pitch-indicator')).toHaveText(`${i + 1} / 12`)
    await expect(page.locator('#pitch-title')).toHaveText(slides[i].title)
    const cue = slides[i].cue
    await expect(page.getByRole('button', { name: stages[cue.stage].name, exact: true })).toHaveAttribute(
      'aria-current',
      'step',
    )
  }

  await page.clock.runFor(18_000)
  await expect(page.locator('#pitch-indicator')).toHaveText('12 / 12')
  await expect(page.locator('#pitch-auto')).toHaveAttribute('aria-pressed', 'false')
  await page.locator('#pitch-jump').selectOption('1')
  await expect(page.locator('#pitch-indicator')).toHaveText('2 / 12')
  await page.locator('#pitch-close').click()
  await expect(page.locator('h1')).toHaveText('Family')
  expect(errors).toEqual([])
})
