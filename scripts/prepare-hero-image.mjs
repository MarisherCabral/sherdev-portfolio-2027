// Hero photo script (enlarges the hero photo and adds the purple reflection)
// Run it with: npm run hero-image

import sharp from 'sharp'

const INPUT = 'public/images/hero_image.png'
const OUTPUT = 'public/images/hero_image_prepared.webp'

const SCALE = 3

const LIGHT = {
  color: [124, 121, 255],
  side: 'left',
  reach: 0.75,
  strength: 0.7,
}

const source = sharp(INPUT)
const { width } = await source.metadata()

const { data: pixels, info } = await source
  .ensureAlpha()
  .resize({ width: Math.round(width * SCALE), kernel: 'mitchell' })
  .raw()
  .toBuffer({ resolveWithObject: true })

const alphaOf = (x, y) => pixels[(y * info.width + x) * 4 + 3]

let personLeft = info.width
let personRight = 0

for (let y = 0; y < info.height; y++) {
  for (let x = 0; x < info.width; x++) {
    if (alphaOf(x, y) > 40) {
      if (x < personLeft) personLeft = x
      if (x > personRight) personRight = x
    }
  }
}

const lightWidth = (personRight - personLeft) * LIGHT.reach

const insideMap = await sharp(pixels, { raw: info })
  .extractChannel('alpha')
  .blur(4 * SCALE)
  .raw()
  .toBuffer()

function softLight(base, tint) {
  if (tint <= 0.5) return base - (1 - 2 * tint) * base * (1 - base)
  const lifted = base <= 0.25 ? ((16 * base - 12) * base + 4) * base : Math.sqrt(base)
  return base + (2 * tint - 1) * (lifted - base)
}

for (let y = 0; y < info.height; y++) {
  for (let x = 0; x < info.width; x++) {
    const i = (y * info.width + x) * 4
    if (pixels[i + 3] === 0) continue

    const distanceIn = LIGHT.side === 'left' ? x - personLeft : personRight - x
    const acrossPerson = Math.max(0, 1 - distanceIn / lightWidth)
    if (acrossPerson === 0) continue

    const awayFromOutline = Math.min(
      1,
      Math.max(0, (insideMap[y * info.width + x] / 255 - 0.8) / 0.2)
    )

    const brightness = (pixels[i] * 0.299 + pixels[i + 1] * 0.587 + pixels[i + 2] * 0.114) / 255

    const amount = acrossPerson * awayFromOutline * brightness * LIGHT.strength

    for (let channel = 0; channel < 3; channel++) {
      const original = pixels[i + channel] / 255
      const tinted = softLight(original, LIGHT.color[channel] / 255)
      pixels[i + channel] = Math.round((original + (tinted - original) * amount) * 255)
    }
  }
}

await sharp(pixels, { raw: info }).webp({ quality: 92, alphaQuality: 100 }).toFile(OUTPUT)

console.log(`Wrote ${OUTPUT} (${info.width} x ${info.height} pixels)`)
