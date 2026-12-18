// Builds everything that is generated from the design system sources in design-system/:
//   tokens.json      every token, resolved for light, dark and compact, with the brief's role name
//   manifest.json    the list of files and components
//   public/ds/   copies for download, plus standalone.html (tokens.css + components.css only)
// Run after any change to design-system/tokens.css, components.css or docs.mjs:
//   node scripts/build-design-system.mjs
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import { COMPONENTS, withIcons } from '../design-system/docs.mjs'

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..')
const DS = path.join(ROOT, 'design-system')
const PUB = path.join(ROOT, 'public/ds')
const css = fs.readFileSync(path.join(DS, 'tokens.css'), 'utf8')

// The theme brief names roles differently. Same values, two names; "role" is the brief's name.
const ROLE = {
  '--bg': 'surface-page', '--surface': 'surface-card', '--surface-raised': 'surface-muted', '--surface-sunken': 'surface-sunken',
  '--surface-hover': 'surface-hover', '--surface-selected': 'surface-selected', '--accent-soft': 'surface-accent-soft',
  '--highlight-bg': 'surface-navy', '--highlight-bg-2': 'surface-navy-raised', '--accent': 'surface-accent', '--surface-inverse': 'surface-inverse',
  '--text': 'text', '--text-muted': 'text-secondary', '--text-subtle': 'text-muted', '--text-placeholder': 'text-placeholder',
  '--text-disabled': 'text-disabled', '--text-link': 'text-link', '--text-on-navy': 'text-on-navy', '--text-on-navy-muted': 'text-on-navy-muted',
  '--on-accent': 'text-on-accent', '--btn-secondary-text': 'text-on-primary', '--accent-text': 'text-accent',
  '--border': 'border', '--border-strong': 'border-strong', '--border-emphasis': 'border-emphasis', '--border-danger': 'border-danger', '--focus-ring': 'focus-ring',
  '--btn-secondary-bg': 'fill-primary', '--btn-secondary-hover': 'fill-primary-hover', '--btn-secondary-pressed': 'fill-primary-pressed',
  '--btn-primary-bg': 'fill-accent', '--btn-primary-hover': 'fill-accent-hover', '--btn-primary-pressed': 'fill-accent-pressed',
  '--fill-danger': 'fill-danger', '--fill-disabled': 'fill-disabled',
  '--ok': 'success', '--ok-bg': 'success-soft', '--ok-ink': 'success-text', '--warn': 'warning', '--warn-bg': 'warning-soft', '--warn-ink': 'warning-text',
  '--bad': 'danger', '--bad-bg': 'danger-soft', '--bad-ink': 'danger-text', '--info': 'info', '--info-bg': 'info-soft', '--info-ink': 'info-text',
  '--neutral': 'neutral', '--neutral-bg': 'neutral-soft', '--neutral-ink': 'neutral-text',
  '--shadow-card': 'shadow-1', '--shadow-raised': 'shadow-2', '--shadow-toast': 'shadow-3', '--shadow-modal': 'shadow-4',
  '--r-hair': 'radius-xs', '--r-xs': 'radius-s', '--r-control': 'radius-m', '--r-box': 'radius-l', '--r-pill': 'radius-full',
}

const sets = { base: {}, dark: {}, compact: {} }
const notes = {}
const order = []
for (const block of css.matchAll(/(\/\*[\s\S]*?\*\/)|([^{}]+)\{([^{}]*)\}/g)) {
  if (block[1]) continue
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
const resolve = (value, scope, depth = 0) => depth > 12 ? value : value.replace(/var\((--[\w-]+)(?:,\s*([^()]*))?\)/g, (m, name, fallback) => {
  const v = scope[name]
  if (v !== undefined) return resolve(v, scope, depth + 1)
  return fallback !== undefined ? fallback.trim() : m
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
  if (ROLE[n]) t.role = ROLE[n]
  if (notes[n]) t.use = notes[n]
  tokens[n] = t
}
const json = JSON.stringify({ name: 'MegaEvolution yellow + navy theme', source: 'design-system/tokens.css', modes: { light: "default, or data-mode='light'", dark: "data-mode='dark'" }, density: { comfortable: 'default', compact: "data-density='compact'" }, count: names.length, tokens }, null, 2) + '\n'

const manifest = {
  name: 'MegaEvolution design system',
  theme: 'yellow + navy',
  files: {
    'tokens.css': 'Every token as a CSS custom property, light and dark, one comment per token',
    'tokens.json': 'The same tokens resolved for light, dark and compact, with the brief\'s role name',
    'components.css': 'The basic components (ds-*). Needs tokens.css only',
    'docs.mjs': 'Per component: purpose, measurements, rules and the HTML of every example',
    'standalone.html': 'Every component drawn with tokens.css and components.css alone',
    'README.md': 'How to use the system, for developers and for AI tools',
    'decisions.md': 'Each decision and why',
  },
  tokens: names.length,
  components: COMPONENTS.map((c) => ({ id: c.id, name: c.name })),
}

// standalone.html: proves the two CSS files need nothing else
const demo = (d) => `<h3>${d.title}</h3><div class="demo${d.navy ? ' ds-on-navy' : ''}${d.layout ? ' demo--' + d.layout : ''}">${d.items.map((i) => `<div class="item">${withIcons(i.html)}<small>${i.label}</small></div>`).join('')}</div>`
const standalone = `<!doctype html>
<html lang="en" data-mode="light">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>MegaEvolution design system — standalone components</title>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap">
<link rel="stylesheet" href="tokens.css"><link rel="stylesheet" href="components.css">
<style>
/* page scaffolding for this test file only: not part of the design system */
main { padding-block: var(--space-48); display: grid; gap: var(--space-64); }
section { display: grid; gap: var(--space-16); }
h3 { margin: var(--space-8) 0 0; font-size: var(--fs-note); font-weight: 600; color: var(--text-subtle); }
.demo { display: flex; flex-wrap: wrap; align-items: flex-start; gap: var(--space-16) var(--space-24); padding: var(--space-24); border-radius: var(--r-box); box-shadow: inset 0 0 0 1px var(--border); }
.demo.ds-on-navy { box-shadow: none; }
.demo--col { display: grid; }
.demo--grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }
.item { display: grid; gap: var(--space-8); justify-items: start; min-width: 0; }
.demo--col .item, .demo--grid .item { justify-items: stretch; }
.item > small { font-size: var(--fs-label); color: var(--text-subtle); }
.bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: var(--space-16); }
</style>
</head>
<body class="ds-base">
<main class="ds-container">
<div class="bar">
  <header class="ds-sechead" style="margin:0"><p class="ds-label">Design system · standalone</p><h1 class="ds-head">Every component, with tokens.css and components.css only</h1></header>
  <div class="ds-seg" role="group" aria-label="Mode"><button type="button" aria-pressed="true" data-set="light">Light</button><button type="button" aria-pressed="false" data-set="dark">Dark</button></div>
</div>
${COMPONENTS.map((c, i) => `<section id="${c.id}"><h2 class="ds-card-title-lg">${i + 1} · ${c.name}</h2><p class="ds-small">${c.summary}</p>${c.demos.map(demo).join('')}</section>`).join('\n')}
</main>
<script>
document.querySelectorAll('[data-set]').forEach(function (b) { b.addEventListener('click', function () {
  document.documentElement.dataset.mode = b.dataset.set
  document.querySelectorAll('[data-set]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)) })
}) })
</script>
</body>
</html>
`

fs.mkdirSync(PUB, { recursive: true })
fs.writeFileSync(path.join(DS, 'tokens.json'), json)
fs.writeFileSync(path.join(DS, 'manifest.json'), JSON.stringify(manifest, null, 2) + '\n')
for (const f of ['tokens.css', 'tokens.json', 'components.css', 'manifest.json']) fs.copyFileSync(path.join(DS, f), path.join(PUB, f))
fs.writeFileSync(path.join(PUB, 'standalone.html'), standalone)
console.log('tokens:', names.length, '· with a dark value:', names.filter((n) => tokens[n].dark).length, '· components:', COMPONENTS.length, '· examples:', COMPONENTS.reduce((n, c) => n + c.demos.reduce((m, d) => m + d.items.length, 0), 0))
