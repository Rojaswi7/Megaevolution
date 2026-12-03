// One-off: make the yellow-bolt logos from the lime ones.
//   public/logo-yellow.png        navy wordmark + yellow bolt  (light mode)
//   public/logo-yellow-dark.png   white wordmark + yellow bolt (dark mode, and on navy)
// Run: node scripts/recolor-logos.mjs
import sharp from 'sharp'
import path from 'path'
import { fileURLToPath } from 'url'

const PUB = path.join(path.dirname(fileURLToPath(import.meta.url)), '../public')
const YELLOW = [255, 209, 46]

// Any greenish-yellow pixel (the lime bolt and its anti-aliased edge) takes the yellow; alpha is kept.
async function recolor(src, out) {
  const { data, info } = await sharp(path.join(PUB, src)).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  let changed = 0
  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3]
    if (!a) continue
    const isLime = g > 140 && g > b + 50 && r > 110 && g >= r - 20
    if (isLime) { data[i] = YELLOW[0]; data[i + 1] = YELLOW[1]; data[i + 2] = YELLOW[2]; changed++ }
  }
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toFile(path.join(PUB, out))
  console.log(out, `${info.width}x${info.height}`, 'recoloured pixels:', changed)
}

await recolor('logo-deck-light.png', 'logo-yellow.png')
await recolor('logo-deck.png', 'logo-yellow-dark.png')
