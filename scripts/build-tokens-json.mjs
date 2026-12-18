// Reads styles/tokens.css and writes design-system/tokens.json (also copied to public/design-system/),
// so the /design-system page, the written guide and other tools all read the same values.
// Run after every change to tokens.css:  node scripts/build-tokens-json.mjs
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const css = fs.readFileSync(path.join(ROOT, 'styles/tokens.css'), 'utf8')

const sets = { base: {}, dark: {}, compact: {} }
const notes = {}
const order = []
let legacy = false
for (const block of css.matchAll(/(\/\*[\s\S]*?\*\/)|([^{}]+)\{([^{}]*)\}/g)) {
  if (block[1]) { if (/old names/.test(block[1])) legacy = true; else if (/layer 2|page top/.test(block[1])) legacy = false; continue }
  if (legacy) continue
  const sel = block[2].trim()
  const into = /data-density/.test(sel) ? sets.compact : /data-mode='dark'/.test(sel) ? sets.dark : sets.base
  for (const line of block[3].split('\n')) {
    const note = /\/\*\s*(.*?)\s*\*\//.exec(line)
    for (const d of line.replace(/\/\*.*?\*\//g, '').matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
      into[d[1]] = d[2].trim()
      if (into === sets.base) { order.push(d[1]); if (note && !notes[d[1]]) notes[d[1]] = note[1] }
    }
  }
}
const resolve = (value, scope, depth = 0) => depth > 12 ? value : value.replace(/var\((--[\w-]+)(?:,\s*([^()]*(?:\([^()]*\))?[^()]*))?\)/g, (m, name, fallback) => {
  const v = scope[name]
  if (v !== undefined) return resolve(v, scope, depth + 1)
  if (fallback !== undefined) return resolve(fallback.trim(), scope, depth + 1)
  return name === '--font-sans' ? 'Poppins' : name === '--font-serif' ? 'DM Serif Display' : m
})
const light = sets.base, dark = { ...sets.base, ...sets.dark }, compact = { ...sets.base, ...sets.compact }
const names = [...new Set(order)]
const tokens = {}
for (const n of names) {
  const t = { layer: n.startsWith('--p-') ? 'primitive' : 'semantic', value: light[n], light: resolve(light[n], light) }
  const dv = resolve(dark[n], dark)
  if (dv !== t.light) t.dark = dv
  const cv = resolve(compact[n], compact)
  if (cv !== t.light) t.compact = cv
  if (notes[n]) t.use = notes[n]
  tokens[n] = t
}
const out = { name: 'MegaEvolution yellow + navy theme', source: 'styles/tokens.css', modes: { light: "default, or data-mode='light'", dark: "data-mode='dark'" }, density: { comfortable: 'default', compact: "data-density='compact'" }, count: names.length, tokens }
const json = JSON.stringify(out, null, 2) + '\n'
fs.writeFileSync(path.join(ROOT, 'design-system/tokens.json'), json)
fs.writeFileSync(path.join(ROOT, 'public/design-system/tokens.json'), json)
fs.copyFileSync(path.join(ROOT, 'styles/tokens.css'), path.join(ROOT, 'public/design-system/tokens.css'))
console.log('tokens:', names.length, '· with a dark value:', names.filter((n) => tokens[n].dark).length)
