import sharp from 'sharp'
import { mkdir } from 'node:fs/promises'

const slots = ['h0-landing', 'h1-ingredients', 'h2-mix', 'h3-bake', 'h4-decorate', 'h5-celebrate', 'cta-final']
const out = 'public/images/story'
await mkdir(out, { recursive: true })

for (const slot of slots) {
  const source = `assets-src/story/${slot}.jpg`
  for (const width of [768, 1280, 1920, 2560]) {
    const image = sharp(source).resize({ width, withoutEnlargement: true }).modulate({ saturation: 0.95, brightness: 0.97 })
    await image.clone().avif({ quality: 55 }).toFile(`${out}/${slot}-l-${width}.avif`)
    await image.clone().webp({ quality: 72 }).toFile(`${out}/${slot}-l-${width}.webp`)
    await image.clone().jpeg({ quality: 78, mozjpeg: true }).toFile(`${out}/${slot}-l-${width}.jpg`)
  }
  for (const width of [480, 780, 1170]) {
    const image = sharp(source).resize(width, Math.round(width * 16 / 9), { fit: 'cover', position: 'attention' }).modulate({ saturation: 0.95, brightness: 0.97 })
    await image.clone().avif({ quality: 55 }).toFile(`${out}/${slot}-p-${width}.avif`)
    await image.clone().webp({ quality: 72 }).toFile(`${out}/${slot}-p-${width}.webp`)
    await image.clone().jpeg({ quality: 78, mozjpeg: true }).toFile(`${out}/${slot}-p-${width}.jpg`)
  }
  const placeholder = await sharp(source).resize(24).jpeg({ quality: 40 }).toBuffer()
  await sharp(placeholder).toFile(`${out}/${slot}-placeholder.jpg`)
}
