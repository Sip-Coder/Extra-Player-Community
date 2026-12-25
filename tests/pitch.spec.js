import { expect, test } from '@playwright/test'
import { meetupGroups, slides } from '../src/deck.js'

const watchErrors = (page) => {
  const errors = []
  page.on('pageerror', (error) => errors.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text())
  })
  return errors
}

test('opens the founders pitch deck from the Family tab and steps through all 12 slides', async ({
  page,
}) => {
  const errors = watchErrors(page)
  await page.goto('/')
  await expect(page.locator('h1')).toHaveText('Family')
  await expect(page.getByRole('button', { name: 'Pitch Deck' }).first()).toBeVisible()
  await page.locator('#pitch-open').click()
  await expect(page.locator('#pitch')).toBeVisible()
  await expect(page.locator('#pitch-indicator')).toHaveText('1 / 12')
  await expect(page.locator('#pitch-title')).toHaveText(slides[0].title)
  await expect(page.locator('#world')).toBeVisible()

  for (let i = 1; i < slides.length; i++) {
    await page.locator('#pitch-next').click()
    await expect(page.locator('#pitch-indicator')).toHaveText(`${i + 1} / 12`)
    await expect(page.locator('#pitch-title')).toHaveText(slides[i].title)
  }

  await page.locator('#pitch-prev').click()
  await expect(page.locator('#pitch-indicator')).toHaveText('11 / 12')
  await page.locator('#pitch-jump').selectOption('1')
  await expect(page.locator('#pitch-title')).toHaveText(slides[1].title)

  await page.locator('#pitch-notes summary').click()
  await expect(page.locator('#pitch-notes')).toHaveAttribute('open', '')
  await expect(page.locator('#pitch-notes-text')).toContainText('Las Vegas AI Meetup lists 494 members')

  await page.keyboard.press('Escape')
  await expect(page.locator('#pitch')).toBeHidden()
  await expect(page.locator('h1')).toHaveText('Family')
  expect(errors).toEqual([])
})

test('Meetup.com comparison and research citations render with real source links', async ({ page }) => {
  const errors = watchErrors(page)
  await page.goto('/')
  await page.locator('#pitch-toggle').click()
  await page.locator('#pitch-jump').selectOption('1')
  const table = page.locator('#meetup-table')
  await expect(table).toBeVisible()
  await expect(table.locator('tbody tr')).toHaveCount(meetupGroups.length)
  for (const group of meetupGroups) {
    const link = table.getByRole('link', { name: group.name, exact: true })
    await expect(link).toHaveAttribute('href', group.url)
    await expect(table).toContainText(group.members)
  }
  await expect(page.locator('#pitch-body')).toContainText('3–10 RSVPs')
  await expect(page.locator('#pitch-body')).toContainText('RSVP means Meetup')

  await page.locator('#pitch-jump').selectOption('2')
  await expect(page.locator('#pitch-body')).toContainText('Market advantages')
  await expect(page.locator('#pitch-body')).toContainText('Honest risks')
  await expect(page.locator('#pitch-body')).toContainText('the Library')
  await expect(page.locator('#pitch-body')).toContainText('the Arsenal')

  await page.locator('#pitch-jump').selectOption('6')
  await expect(page.locator('#venue-table')).toContainText('Library District')
  await expect(page.locator('#venue-table')).toContainText('StartUpNV')
  await expect(page.locator('#venue-table')).toContainText('Beacon Center')
  await expect(page.locator('#venue-table')).toContainText('Muze Office')
  await expect(page.locator('#venue-table')).toContainText('Mothership Coffee')
  await expect(page.locator('#venue-table').getByRole('link', { name: 'Library District' })).toHaveAttribute(
    'href',
    'https://thelibrarydistrict.org/rental-facilities/',
  )
  await expect(page.locator('#pitch-body')).toContainText('$67/month')
  await expect(page.locator('#pitch-body')).toContainText('$500–$5,000')
  await expect(page.locator('#pitch-body')).toContainText('drafts')
  await expect(page.locator('#pitch-body a[href="https://aifunnelinsider.com/skool-community-price-index/"]')).toBeVisible()

  await page.locator('#pitch-title').click()
  await page.keyboard.press('ArrowRight')
  await expect(page.locator('#pitch-indicator')).toHaveText('8 / 12')
  await page.keyboard.press('ArrowLeft')
  await expect(page.locator('#pitch-indicator')).toHaveText('7 / 12')
  expect(errors).toEqual([])
})

test('pitch deck keeps 3D controls, hide mode, and Family autoplay intact', async ({ page }) => {
  const errors = watchErrors(page)
  await page.clock.install()
  await page.goto('/')
  await page.locator('#pitch-open').click()
  await page.getByRole('button', { name: 'Vegas Night' }).click()
  await expect(page.locator('body')).toHaveAttribute('data-mood', '2')
  await page.locator('#views').click()
  await expect(page.locator('#presets')).toBeVisible()
  await page.locator('#presets').getByRole('button', { name: 'Overview' }).click()
  await page.keyboard.press('h')
  await expect(page.locator('#pitch')).toBeHidden()
  await page.locator('#restore').click()
  await expect(page.locator('#pitch')).toBeVisible()
  await page.locator('#pitch-close').click()
  await expect(page.locator('h1')).toHaveText('Family')
  await page.locator('#play').click()
  await expect(page.locator('#panel .eyebrow')).toContainText('Scene 1 / 3')
  await page.clock.runFor(11_500)
  await expect(page.locator('#panel .eyebrow')).toContainText('Scene 2 / 3')
  await page.clock.runFor(11_500)
  await expect(page.locator('#panel .eyebrow')).toContainText('Scene 3 / 3')
  await page.clock.runFor(11_500)
  await expect(page.locator('#panel .eyebrow')).toContainText('Complete')
  expect(errors).toEqual([])
})

test('pitch deck stays usable on a phone without covering navigation', async ({ browser, baseURL }) => {
  const page = await browser.newPage({
    baseURL,
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    reducedMotion: 'reduce',
  })
  const errors = watchErrors(page)
  await page.goto('/')
  await page.locator('#pitch-open').tap()
  await expect(page.locator('#pitch')).toBeVisible()
  const deck = await page.locator('#pitch').boundingBox()
  const nav = await page.locator('nav').boundingBox()
  expect(deck.x).toBeGreaterThanOrEqual(0)
  expect(deck.x + deck.width).toBeLessThanOrEqual(390)
  expect(deck.y + deck.height).toBeLessThanOrEqual(nav.y + 1)
  expect(deck.y).toBeGreaterThan(300)
  await page.locator('#pitch-next').tap()
  await expect(page.locator('#pitch-indicator')).toHaveText('2 / 12')
  await page.locator('#pitch-jump').selectOption('1')
  await expect(page.locator('#meetup-cards')).toBeVisible()
  await expect(page.locator('#meetup-cards a[href="https://www.meetup.com/las-vegas-ai-meetup/"]')).toBeVisible()
  const cards = await page.locator('#meetup-cards').boundingBox()
  expect(cards.width).toBeGreaterThan(200)
  await page.locator('#pitch-notes summary').tap()
  await expect(page.locator('#pitch-notes-text')).toBeVisible()
  await page.locator('#pitch-close').tap()
  await expect(page.locator('#pitch')).toBeHidden()
  await expect(page.getByRole('button', { name: 'Play scenario' })).toBeVisible()
  expect(errors).toEqual([])
  await page.close()
})
