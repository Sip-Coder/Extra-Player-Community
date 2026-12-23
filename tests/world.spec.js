import { expect, test } from '@playwright/test'
import { stages } from '../src/stages.js'

test('each world has reachable stories and every shot targets a story', async ({ page }) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  await page.goto('/')
  await expect(page.locator('body')).not.toHaveClass(/reading/)
  for (const stage of stages) {
    await page.getByRole('button', { name: stage.name, exact: true }).click()
    await expect(page.locator('h1')).toHaveText(stage.name)
    await expect(page.locator('.pin:visible')).toHaveCount(stage.stories.length)
    for (const [name] of stage.stories) {
      await page.getByRole('button', { name, exact: true }).click({ trial: true })
    }
    for (const [, goal, shots] of stage.scenarios) {
      expect(goal).toBeTruthy()
      expect(shots).toHaveLength(stage.stories.length)
      expect(new Set(shots.map(([id]) => id)).size).toBe(stage.stories.length)
      for (const [id] of shots) expect(stage.stories[id]).toBeDefined()
    }
  }
  await page.getByRole('button', { name: 'Flagship summit' }).click()
  await expect(page.locator('h2:visible')).toHaveText('Flagship summit')
  await page.keyboard.press('Escape')
  await page.getByRole('button', { name: 'Vegas Night' }).click()
  await expect(page.locator('body')).toHaveAttribute('data-mood', '2')
  await page.keyboard.press('h')
  await expect(page.locator('nav')).toBeHidden()
  await page.locator('#restore').click()
  await expect(page.locator('nav')).toBeVisible()
  expect(errors).toEqual([])
})

test('autoplay visits every story pin in order on every stage and scenario', async ({ page }) => {
  test.setTimeout(120_000)
  await page.clock.install()
  await page.goto('/')
  for (const stage of stages) {
    await page.getByRole('button', { name: stage.name, exact: true }).click()
    for (let scenarioIndex = 0; scenarioIndex < stage.scenarios.length; scenarioIndex++) {
      if (scenarioIndex > 0) {
        await page.locator('#director').click()
        await page.locator('#scenario-choice').selectOption(String(scenarioIndex))
      }
      const shots = stage.scenarios[scenarioIndex][2]
      await page.locator('#play').click()
      const visited = []
      for (let step = 0; step < shots.length; step++) {
        await expect(page.locator('#panel .eyebrow')).toContainText(
          `Scene ${step + 1} / ${stage.stories.length}`,
        )
        const pinName = stage.stories[shots[step][0]][0]
        await expect(page.locator('.pin.active')).toHaveAccessibleName(pinName)
        await expect(page.locator('#panel')).toContainText(shots[step][1])
        visited.push(shots[step][0])
        if (step < shots.length - 1) await page.clock.runFor(11_500)
      }
      expect(visited).toEqual(shots.map(([id]) => id))
      expect(new Set(visited).size).toBe(stage.stories.length)
      await page.clock.runFor(11_500)
      await expect(page.locator('#panel .eyebrow')).toContainText('Complete')
      await page.locator('#close').click()
      await expect(page.locator('h1')).toHaveText(stage.name)
    }
  }
})

test('direct a different stage, pause and step between groups', async ({ page }) => {
  await page.goto('/')
  await page.locator('#director').click()
  await page.locator('#stage-choice').selectOption('2')
  await page.locator('#scenario-choice').selectOption('1')
  await expect(page.locator('.metrics')).toContainText('240')
  await page.locator('#play').click()
  await expect(page.locator('.pin.active')).toHaveAccessibleName('Workshop room')
  await page.locator('#toggle').click()
  await page.locator('#forward').click()
  await expect(page.locator('#toggle')).toHaveText('Resume')
  await expect(page.locator('.pin.active')).toHaveAccessibleName('the Library')
  await page.locator('#back').click()
  await page.locator('#close').click()
  await expect(page.locator('h1')).toHaveText('Village')
})

test('phone copy stays onscreen and pins work by touch', async ({ browser, baseURL }) => {
  const page = await browser.newPage({
    baseURL,
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: 'reduce',
  })
  await page.goto('/')
  const box = await page.locator('.overview p').boundingBox()
  expect(box.x).toBeGreaterThanOrEqual(0)
  expect(box.x + box.width).toBeLessThanOrEqual(390)
  await page.getByRole('button', { name: 'Jack In' }).tap()
  await expect(page.locator('#panel')).toContainText('ExtraPlayer.ai is only the intro app')
  const pin = await page.locator('.pin.active').boundingBox()
  expect(pin.y + pin.height).toBeLessThan((await page.locator('#panel').boundingBox()).y)
  await page.getByRole('button', { name: 'Nation', exact: true }).tap()
  await page.getByRole('button', { name: 'Play scenario' }).tap()
  await expect(page.locator('#panel .eyebrow')).toContainText('Scene 1 / 6')
  await page.close()
})
