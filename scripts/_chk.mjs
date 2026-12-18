import fs from 'fs'
const defs = new Set()
for (const f of ['design-system/tokens.css', 'styles/site-tokens.css']) for (const m of fs.readFileSync(f, 'utf8').matchAll(/(--[\w-]+)\s*:/g)) defs.add(m[1])
const used = {}
const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = d + '/' + e.name; if (e.isDirectory()) { if (!/node_modules|\.next|\.git/.test(p)) walk(p) } else if (/\.(css|tsx|ts)$/.test(p)) { const s = fs.readFileSync(p, 'utf8'); const local = new Set([...s.matchAll(/(--[\w-]+)\s*:/g)].map((m) => m[1])); for (const m of s.matchAll(/var\((--[\w-]+)/g)) if (!defs.has(m[1]) && !local.has(m[1])) (used[m[1]] ||= new Set()).add(p) } } }
for (const d of ['styles', 'app', 'components', 'design-system']) walk(d)
console.log(Object.entries(used).map(([k, v]) => k + ' ← ' + [...v].slice(0, 2).join(', ')).join('\n') || 'all defined')
