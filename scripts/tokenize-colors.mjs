// One-off: point literal colours at role tokens so the palette and dark mode can change in one place.
// Run: node scripts/tokenize-colors.mjs   (rewrites styles/*.css in place; prints a summary)
//   text / borders / outlines   var(--navy), #0e0d39          -> var(--ink)
//   fills                       var(--navy), #0e0d39          -> var(--dark)
//   inner dark fills            #1b1a50                       -> var(--dark-2)
//   accent                      var(--lime), #c6f04d          -> var(--accent)
//   accent with alpha           rgba(198,240,77,a) etc.       -> color-mix(in srgb, var(--accent) a%, transparent)
//   ink with alpha              rgba(14,13,57,a)              -> rgb(var(--ink-rgb) / a)   (text, lines, tints)
//   scrims and drop shadows     rgba(14,13,57,a)              -> rgb(var(--shadow-rgb) / a) (stay dark in dark mode)
//   white fills                 #fff                          -> var(--surface)
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '../styles')
const count = {}
const hit = (k) => (count[k] = (count[k] || 0) + 1)

function fix(prop, value) {
  if (prop.startsWith('--')) return value // token definitions are edited by hand
  const p = prop.toLowerCase()
  const isBg = p.startsWith('background')
  const isGradient = /gradient\(/.test(value)
  const isDropShadow = (p === 'box-shadow' && !/inset/.test(value)) || p === 'text-shadow' || p === 'filter'
  let v = value

  v = v.replace(/var\(--navy\)|#0e0d39\b/gi, () => { hit(isBg ? 'navy->dark' : 'navy->ink'); return isBg ? 'var(--dark)' : 'var(--ink)' })
  v = v.replace(/#1b1a50\b/gi, () => { hit('inner->dark-2'); return 'var(--dark-2)' })
  v = v.replace(/var\(--lime\)|#c6f04d\b/gi, () => { hit('lime->accent'); return 'var(--accent)' })
  v = v.replace(/rgba\(\s*(?:198,\s*240,\s*77|214,\s*255,\s*77)\s*,\s*([0-9.]+)\s*\)/gi, (_, a) => { hit('lime-alpha'); return `color-mix(in srgb, var(--accent) ${Math.round(parseFloat(a) * 1000) / 10}%, transparent)` })
  v = v.replace(/rgba\(\s*14,\s*13,\s*57\s*,\s*([0-9.]+)\s*\)/gi, (_, a) => {
    const scrim = isDropShadow || (isBg && isGradient)
    hit(scrim ? 'ink-alpha->shadow' : 'ink-alpha->ink')
    return `rgb(var(--${scrim ? 'shadow' : 'ink'}-rgb) / ${a})`
  })
  if (isBg && !isGradient) v = v.replace(/#fff(?:fff)?\b/gi, () => { hit('white-fill->surface'); return 'var(--surface)' })
  return v
}

let files = 0
for (const f of fs.readdirSync(DIR).filter((x) => x.endsWith('.css'))) {
  const full = path.join(DIR, f)
  const src = fs.readFileSync(full, 'utf8')
  // prop: value pairs; selectors never contain these colour tokens, so a loose match is safe
  const out = src.replace(/([a-zA-Z-]+)(\s*:\s*)([^;{}]+)/g, (m, prop, sep, value) => {
    if (!/navy|lime|#0e0d39|#1b1a50|#c6f04d|rgba\(\s*14,|rgba\(\s*198,|rgba\(\s*214,|#fff/i.test(value)) return m
    return prop + sep + fix(prop, value)
  })
  if (out !== src) { fs.writeFileSync(full, out); files++ }
}
console.log('files changed:', files)
console.log(count)
