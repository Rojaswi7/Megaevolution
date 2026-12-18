// Building blocks of the /design-system pages.
import type { ReactNode } from 'react'
import { href } from '@/data/site'
import { ICON_PATHS, withIcons, pretty, type Demo } from '@/design-system/docs.mjs'
import { contrast, tokenValue, tokenUse, primitives } from '@/lib/ds'
import DsShell from './DsShell'
import { DOC_PAGES } from './nav'

export function DocFrame({ lang, current, children }: { lang: string; current: string; children: ReactNode }) {
  return <DsShell current={current} pages={DOC_PAGES.map((p) => ({ ...p, href: href(lang, p.path) }))}>{children}</DsShell>
}

export function DsIcon({ name, size = 16 }: { name: string; size?: number }) {
  return <svg className="ds-icon" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path d={ICON_PATHS[name] ?? ''} /></svg>
}

export function Section({ id, title, lead, flag, children }: { id: string; title: string; lead: string; flag?: 'Fixed' | 'Guidance'; children: ReactNode }) {
  return (
    <section className="doc-sec" id={id} aria-labelledby={`${id}-h`}>
      <header>
        {flag && <span className={`ds-badge doc-flag ${flag === 'Fixed' ? 'ds-badge--solid' : 'ds-badge--icon'}`}>{flag}</span>}
        <h2 className="ds-head" id={`${id}-h`}>{title}</h2>
        <p className="ds-body">{lead}</p>
      </header>
      {children}
    </section>
  )
}

export function Sub({ children }: { children: ReactNode }) {
  return <h3 className="ds-card-title doc-sub">{children}</h3>
}

export function Rules({ items, kind = 'plain' }: { items: readonly ReactNode[]; kind?: 'plain' | 'do' | 'dont' }) {
  return (
    <ul className={`doc-list doc-list--${kind}`}>
      {items.map((r, i) => <li key={i}><DsIcon name={kind === 'dont' ? 'close' : 'check'} /><span>{r}</span></li>)}
    </ul>
  )
}

/** One set of examples: the samples, then the exact HTML that drew them. */
export function DemoBlock({ demo }: { demo: Demo }) {
  const code = demo.items.map((i) => `<!-- ${i.label} -->\n${pretty(withIcons(i.html))}`).join('\n\n')
  return (
    <div className="doc-block">
      <p className="ds-note"><b>{demo.title}</b></p>
      <div className={`doc-demo${demo.layout ? ` doc-demo--${demo.layout}` : ''}${demo.navy ? ' ds-on-navy' : ''}`}>
        {demo.items.map((item, i) => (
          <div className="doc-item" key={i}>
            <div dangerouslySetInnerHTML={{ __html: withIcons(item.html) }} />
            <small>{item.label}</small>
          </div>
        ))}
      </div>
      <details className="doc-code"><summary>Code</summary><pre>{code}</pre></details>
    </div>
  )
}

function Ratio({ fg, bg, min }: { fg: string; bg: string; min: number }) {
  const cell = (mode: 'light' | 'dark') => {
    const r = contrast(fg, bg, mode)
    if (r === null) return '–'
    return <span className={`doc-ratio${min && r < min ? ' doc-ratio--bad' : ''}`}>{r.toFixed(1)}:1</span>
  }
  return <>{cell('light')} · {cell('dark')}</>
}

export type ColourRow = readonly [token: string, use: string, on?: string, min?: number]

/** Colour roles: sample, name, light and dark value, what it is for, and contrast on its background. */
export function ColourTable({ rows, caption }: { rows: readonly ColourRow[]; caption: string }) {
  const anyRatio = rows.some((r) => r[2])
  return (
    <div className="doc-scroll">
      <table className="doc-spec">
        <caption className="ds-sr">{caption}</caption>
        <thead><tr><th>Token</th><th>Light</th><th>Dark</th><th>Use</th>{anyRatio && <th>Contrast (light · dark)</th>}</tr></thead>
        <tbody>
          {rows.map(([token, use, on, min]) => (
            <tr key={token}>
              <td><span className="doc-tok"><i className="doc-swatch" style={{ background: `var(${token})` }} /><code>{token}</code></span></td>
              <td><code>{tokenValue(token, 'light')}</code></td>
              <td><code>{tokenValue(token, 'dark')}</code></td>
              <td>{use}</td>
              {anyRatio && <td>{on ? <><Ratio fg={token} bg={on} min={min ?? 0} /> on <code>{on}</code></> : '–'}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Palette({ name, prefix }: { name: string; prefix: string }) {
  return (
    <div className="doc-pal">
      <p className="ds-label">{name}</p>
      <ul>
        {primitives(prefix).map((t) => (
          <li key={t}><i style={{ background: `var(${t})` }} /><code>{t}</code><small className="ds-caption">{tokenValue(t)}</small></li>
        ))}
      </ul>
    </div>
  )
}

export type SpecRow = readonly [token: string, sample: ReactNode, use?: string]

/** Any non-colour scale: name, value, sample, use. */
export function SpecTable({ rows, caption, valueHead = 'Value', sample = true }: { rows: readonly SpecRow[]; caption: string; valueHead?: string; sample?: boolean }) {
  return (
    <div className="doc-scroll">
      <table className="doc-spec">
        <caption className="ds-sr">{caption}</caption>
        <thead><tr><th>Token</th><th>{valueHead}</th>{sample && <th>Sample</th>}<th>Use</th></tr></thead>
        <tbody>
          {rows.map(([token, smp, use]) => (
            <tr key={token}>
              <td><code>{token}</code></td>
              <td><code>{tokenValue(token)}</code></td>
              {sample && <td>{smp}</td>}
              <td>{use ?? tokenUse(token)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** A plain two-or-more column table of facts. */
export function FactTable({ head, rows, caption }: { head: readonly string[]; rows: readonly (readonly ReactNode[])[]; caption: string }) {
  return (
    <div className="doc-scroll">
      <table className="doc-spec">
        <caption className="ds-sr">{caption}</caption>
        <thead><tr>{head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{j === 0 ? <b>{c}</b> : c}</td>)}</tr>)}</tbody>
      </table>
    </div>
  )
}
