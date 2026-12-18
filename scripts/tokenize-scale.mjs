// One-off codemod for the developer hand-off: every raw size, radius, spacing and colour value in the
// stylesheets is replaced by the nearest token from styles/tokens.css, so the tokens are the only
// place a value is defined. Run: node scripts/tokenize-scale.mjs  (add --dry to only count)
//
//   font-size      → --fs-micro 10 · label 11 · caption 12 · note 13 · small 14 · body 16 · card 18 ·
//                    card-lg 20 · head-sm (20–24) · head (24–32) · section · title
//   border-radius  → --r-hair 3 · xs 6 · control 10 · box 16 · pill
//   padding/margin/gap → --space-N on the scale 2 4 6 8 10 12 14 16 20 24 28 32 40 48 56 64 80 96 112 144
//   colours        → white / black / navy as tokens or as rgb(var(--…-rgb) / alpha)
// Values inside calc(), clamp(), min(), max() and var() are left alone, except a whole font-size clamp.
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '../styles')
const DRY = process.argv.includes('--dry')
const SPACE = [2, 4, 6, 8, 10, 12, 14, 16, 20, 24, 28, 32, 40, 48, 56, 64, 80, 96, 112, 144]
const stats = { fontSize: 0, radius: 0, space: 0, colour: 0, left: {} }
const leave = (k) => { stats.left[k] = (stats.left[k] || 0) + 1 }

const toPx = (t) => { const m = /^(-?\d*\.?\d+)(px|rem)$/.exec(t); return m ? parseFloat(m[1]) * (m[2] === 'rem' ? 16 : 1) : null }

function fsToken(px) {
  if (px <= 10.4) return 'var(--fs-micro)'
  if (px <= 11.6) return 'var(--fs-label)'
  if (px <= 12.6) return 'var(--fs-caption)'
  if (px <= 13.6) return 'var(--fs-note)'
  if (px <= 14.6) return 'var(--fs-small)'
  if (px <= 17) return 'var(--fs-body)'
  if (px <= 19) return 'var(--fs-card)'
  if (px <= 22) return 'var(--fs-card-lg)'
  if (px <= 28) return 'var(--fs-head-sm)'
  if (px <= 36) return 'var(--fs-head)'
  if (px <= 52) return 'var(--fs-section)'
  return 'var(--fs-title)'
}
function radiusToken(px) {
  if (px === 0) return '0'
  if (px <= 4) return 'var(--r-hair)'
  if (px <= 8) return 'var(--r-xs)'
  if (px <= 12) return 'var(--r-control)'
  if (px <= 48) return 'var(--r-box)'
  return 'var(--r-pill)'
}
function spaceToken(px) {
  const a = Math.abs(px)
  if (a <= 1) return null // hairline nudges stay as they are
  let best = SPACE[0]
  for (const s of SPACE) if (Math.abs(s - a) < Math.abs(best - a) || (Math.abs(s - a) === Math.abs(best - a) && s > best)) best = s
  return px < 0 ? `calc(var(--space-${best}) * -1)` : `var(--space-${best})`
}

// split a value into top-level tokens (whitespace and "/" separated), keeping functions whole
function tokens(value) {
  const out = []; let cur = '', depth = 0
  for (const ch of value) {
    if (ch === '(') depth++
    if (ch === ')') depth--
    if (depth === 0 && (ch === ' ' || ch === '/')) { if (cur) out.push(cur); out.push(ch); cur = '' } else cur += ch
  }
  if (cur) out.push(cur)
  return out
}
const mapTokens = (value, fn, kind) => tokens(value).map((t) => {
  if (t === ' ' || t === '/' || t === '!important') return t
  const px = toPx(t)
  if (px === null) { if (/\d(px|rem)/.test(t) && !/^var\(/.test(t)) leave(kind + ' in a function'); return t }
  const r = fn(px)
  if (r === null) return t
  stats[kind]++
  return r
}).join('')

function fontSize(value) {
  const v = value.trim()
  const clamp = /^clamp\(([^()]+)\)$/.exec(v)
  if (clamp) {
    const max = toPx(clamp[1].split(',').pop().trim())
    if (max !== null) { stats.fontSize++; return fsToken(max) }
  }
  return mapTokens(v, fsToken, 'fontSize')
}

const DECL = /(?<![-\w])(font-size|border-(?:(?:top|bottom)-(?:left|right)-)?radius|padding(?:-(?:top|right|bottom|left|block|inline)(?:-(?:start|end))?)?|margin(?:-(?:top|right|bottom|left|block|inline)(?:-(?:start|end))?)?|gap|row-gap|column-gap)(\s*:\s*)([^;{}]+)/g

function colours(css) {
  const n0 = stats.colour
  const rgb = (r, g, b, a) => {
    const key = `${+r},${+g},${+b}`
    const name = { '255,255,255': '--white-rgb', '0,0,0': '--black-rgb', '14,13,57': '--navy-rgb' }[key]
    if (!name) { leave('other rgb colour'); return null }
    stats.colour++
    return a === undefined ? `rgb(var(${name}))` : `rgb(var(${name}) / ${a})`
  }
  css = css.replace(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+%?)\s*)?\)/g, (m, r, g, b, a) => rgb(r, g, b, a) || m)
  css = css.replace(/rgba?\(\s*(\d+)\s+(\d+)\s+(\d+)\s*(?:\/\s*([\d.]+%?)\s*)?\)/g, (m, r, g, b, a) => rgb(r, g, b, a) || m)
  css = css.replace(/#(?:fff|ffffff)\b/gi, () => { stats.colour++; return 'var(--p-white)' })
  css = css.replace(/#(?:000|000000)\b/g, () => { stats.colour++; return 'var(--p-black)' })
  css = css.replace(/#0e0d39\b/gi, () => { stats.colour++; return 'var(--p-navy-900)' })
  css = css.replace(/#1b1a50\b/gi, () => { stats.colour++; return 'var(--p-navy-800)' })
  css = css.replace(/#ffd12e\b/gi, () => { stats.colour++; return 'var(--p-yellow-500)' })
  for (const m of css.matchAll(/#[0-9a-fA-F]{3,8}\b/g)) leave('other hex colour ' + m[0].toLowerCase())
  return css
}

for (const file of fs.readdirSync(DIR).filter((f) => f.endsWith('.css') && f !== 'tokens.css')) {
  const full = path.join(DIR, file)
  const src = fs.readFileSync(full, 'utf8')
  // comments are kept as they are: only code is rewritten
  const parts = src.split(/(\/\*[\s\S]*?\*\/)/)
  const out = parts.map((part, i) => {
    if (i % 2) return part
    let css = part.replace(DECL, (m, prop, sep, value) => {
      const tail = /s*$/.exec(value)[0] // keep the spacing before the closing brace
      if (prop === 'font-size') return prop + sep + fontSize(value) + tail
      if (prop.endsWith('radius')) return prop + sep + mapTokens(value.trim(), radiusToken, 'radius') + tail
      return prop + sep + mapTokens(value.trim(), spaceToken, 'space') + tail
    })
    return colours(css)
  }).join('')
  if (!DRY && out !== src) fs.writeFileSync(full, out)
}
console.log(DRY ? 'dry run' : 'written', { fontSize: stats.fontSize, radius: stats.radius, space: stats.space, colour: stats.colour })
console.log('left as raw values:', Object.entries(stats.left).sort((a, b) => b[1] - a[1]).slice(0, 40))
