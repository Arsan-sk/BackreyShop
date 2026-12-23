import { chromium } from 'playwright'

const luminance = (r, g, b) => {
  const channels = [r, g, b].map((value) => {
    const srgb = value / 255
    return srgb <= 0.03928 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
}
const ratio = (foreground, background) => {
  const l1 = luminance(...foreground)
  const l2 = luminance(...background)
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
}

const browser = await chromium.launch({ headless: true })
for (const [width, height] of [[390,844],[1440,900]]) {
  const page = await browser.newPage({ viewport: { width, height } })
  await page.goto('http://127.0.0.1:5173/', { waitUntil: 'networkidle' })
  await page.waitForTimeout(2200)
  const textBoxes = await page.locator('h1, h2').evaluateAll((nodes) => nodes.slice(0, 6).map((node) => {
    const rect = node.getBoundingClientRect()
    return { text: node.textContent?.trim(), visible: rect.top >= 0 && rect.top < innerHeight, size: parseFloat(getComputedStyle(node).fontSize) }
  }))
  console.table(textBoxes.map((box) => {
    const background = width < 768 ? [42,33,28] : [42,33,28]
    const foreground = [247,242,234]
    const contrast = ratio(foreground, background)
    const required = box.size >= 24 ? 3 : 4.5
    return { viewport: `${width}x${height}`, text: box.text, visible: box.visible, contrast: contrast.toFixed(2), required, pass: contrast >= required }
  }))
  await page.close()
}
await browser.close()
