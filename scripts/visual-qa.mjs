import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'

const widths = [360, 390, 430, 768, 1024, 1440, 1920]
const out = 'screenshots'
await mkdir(out, { recursive: true })
const browser = await chromium.launch({ headless: true })
for (const width of widths) {
  const height = width < 768 ? (width === 360 ? 640 : 844) : (width === 768 ? 1024 : width === 1024 ? 768 : 900)
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 })
  const pageErrors = []
  const consoleErrors = []
  page.on('pageerror', (error) => pageErrors.push(error.message))
  page.on('console', (message) => { if (message.type() === 'error') consoleErrors.push(message.text()) })
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(2800)
  const state = await page.evaluate(() => ({
    preloaderVisible: Boolean(document.querySelector('[data-preloader]')),
    rootInert: document.getElementById('root')?.hasAttribute('inert'),
    mainHeight: document.querySelector('main')?.getBoundingClientRect().height,
    footerTop: document.querySelector('footer')?.getBoundingClientRect().top,
    scrollHeight: document.documentElement.scrollHeight,
    viewportWidth: document.documentElement.clientWidth,
    h1: document.querySelector('main h1')?.textContent,
    sections: [...document.querySelectorAll('main section')].length,
    footerCoversCenter: Boolean(document.elementFromPoint(innerWidth / 2, innerHeight / 2)?.closest('footer')),
  }))
  if (state.rootInert || !state.h1 || state.sections < 8 || state.footerCoversCenter || pageErrors.length || consoleErrors.length) {
    throw new Error(`Unexpected rendered page state at ${width}px: ${JSON.stringify({ state, pageErrors, consoleErrors })}`)
  }
  await page.screenshot({ path: `${out}/home-${width}x${height}.png`, fullPage: false })
  if (width === 390) {
    const image = page.locator('#featured-creations img').first()
    await image.scrollIntoViewIfNeeded()
    await page.evaluate(() => {
      const image = document.querySelector('#featured-creations img')
      if (image) {
        image.loading = 'eager'
        image.src = '/images/__missing-image-for-qa__.jpg'
      }
    })
    await page.waitForFunction(() => {
      const image = document.querySelector('#featured-creations img')
      return image?.getAttribute('src') === '/images/image-fallback.svg' && image.complete && image.naturalWidth > 0
    })
    await page.locator('#hero').scrollIntoViewIfNeeded()
    await page.evaluate(() => {
      const picture = document.querySelector('#hero picture')
      picture?.querySelectorAll('source').forEach((source) => source.removeAttribute('srcset'))
      const image = picture?.querySelector('img')
      if (image) {
        image.loading = 'eager'
        image.src = '/images/__missing-story-image-for-qa__.jpg'
      }
    })
    await page.waitForFunction(() => {
      const image = document.querySelector('#hero img[src="/images/image-fallback.svg"]')
      return image?.complete && image.naturalWidth > 0
    })
  }
  if (width === 1440) {
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight))
    await page.waitForFunction(() => document.elementFromPoint(innerWidth / 2, innerHeight / 2)?.closest('footer'))
  }
  await page.close()
}

for (const path of ['/creations', '/classes', '/about', '/contact']) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 })
  const pageErrors = []
  const consoleErrors = []
  page.on('pageerror', (error) => pageErrors.push(error.message))
  page.on('console', (message) => { if (message.type() === 'error') consoleErrors.push(message.text()) })
  await page.goto(`http://127.0.0.1:5173${path}`, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1000)
  await page.evaluate(() => Array.from(document.images).forEach((image) => { image.loading = 'eager' }))
  await page.waitForFunction(() => [...document.images].every((image) => image.complete && image.naturalWidth > 0), null, { timeout: 10000 })
  const state = await page.evaluate(() => ({
    h1: document.querySelector('main h1')?.textContent,
    imageCount: document.images.length,
  }))
  if (!state.h1 || pageErrors.length || consoleErrors.length) {
    throw new Error(`Unexpected rendered page state at ${path}: ${JSON.stringify({ state, pageErrors, consoleErrors })}`)
  }
  await page.close()
}

await browser.close()
