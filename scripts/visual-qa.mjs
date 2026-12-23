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
  page.on('pageerror', (error) => pageErrors.push(error.message))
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
  if (state.rootInert || !state.h1 || state.sections < 8 || state.footerCoversCenter || pageErrors.length) {
    throw new Error(`Unexpected rendered page state at ${width}px: ${JSON.stringify({ state, pageErrors })}`)
  }
  await page.screenshot({ path: `${out}/home-${width}x${height}.png`, fullPage: false })
  await page.close()
}
await browser.close()
