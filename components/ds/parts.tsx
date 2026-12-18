// Small building blocks of the /design-system page.
import type { ReactNode } from 'react'
import { Icon } from '../Icon'
import { contrast, tokenValue, tokenUse, primitives } from '@/lib/ds'

export function Section({ id, n, title, children, lead }: { id: string; n: number; title: string; lead: string; children: ReactNode }) {
  return (
    <section className="ds-sec" id={id} aria-labelledby={`${id}-h`}>
      <header>
        <p className="ds-k">{String(n).padStart(2, '0')}</p>
        <h2 className="ds-h2" id={`${id}-h`}>{title}</h2>
        <p className="ds-p">{lead}</p>
      </header>
      {children}
    </section>
  )
}

export function Rules({ items }: { items: readonly ReactNode[] }) {
  return <ul className="ds-rules">{items.map((r, i) => <li key={i}><Icon name="check" size={16} /><span>{r}</span></li>)}</ul>
}

export function State({ label, children }: { label: string; children: ReactNode }) {
  return <div className="ds-state">{children}<small>{label}</small></div>
}

function Ratio({ fg, bg, min }: { fg: string; bg: string; min: number }) {
  const cell = (mode: 'light' | 'dark') => {
    const r = contrast(fg, bg, mode)
    if (r === null) return '–'
    return <span className={`ds-ratio${min && r < min ? ' ds-ratio--bad' : ''}`}>{r.toFixed(1)}:1</span>
  }
  return <>{cell('light')} · {cell('dark')}</>
}

export type ColourRow = readonly [token: string, use: string, on?: string, min?: number]

/** Semantic colours: sample, name, light and dark value, what it is for, and contrast on its background. */
export function ColourTable({ rows, caption }: { rows: readonly ColourRow[]; caption: string }) {
  return (
    <div className="ds-scroll">
      <table className="ds-spec">
        <caption className="sr">{caption}</caption>
        <thead><tr><th>Token</th><th>Light</th><th>Dark</th><th>Use</th><th>Contrast (light · dark)</th></tr></thead>
        <tbody>
          {rows.map(([token, use, on, min]) => (
            <tr key={token}>
              <td><span className="ds-tok"><i className="ds-chip" style={{ background: `var(${token})` }} /><code>{token}</code></span></td>
              <td><code>{tokenValue(token, 'light')}</code></td>
              <td><code>{tokenValue(token, 'dark')}</code></td>
              <td>{use}</td>
              <td>{on ? <><Ratio fg={token} bg={on} min={min ?? 0} /> on <code>{on}</code></> : '–'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Palette({ name, prefix }: { name: string; prefix: string }) {
  return (
    <div className="ds-pal">
      <p className="ds-k">{name}</p>
      <ul>
        {primitives(prefix).map((t) => (
          <li key={t}><i style={{ background: `var(${t})` }} /><code>{t.replace('--p-', '')}</code><small>{tokenValue(t)}</small></li>
        ))}
      </ul>
    </div>
  )
}

export type SpecRow = readonly [token: string, sample: ReactNode, use?: string]

/** Any non-colour scale: sample, name, value, use. */
export function SpecTable({ rows, caption, valueHead = 'Value' }: { rows: readonly SpecRow[]; caption: string; valueHead?: string }) {
  return (
    <div className="ds-scroll">
      <table className="ds-spec">
        <caption className="sr">{caption}</caption>
        <thead><tr><th>Token</th><th>{valueHead}</th><th>Sample</th><th>Use</th></tr></thead>
        <tbody>
          {rows.map(([token, sample, use]) => (
            <tr key={token}>
              <td><code>{token}</code></td>
              <td><code>{tokenValue(token)}</code></td>
              <td>{sample}</td>
              <td>{use ?? tokenUse(token)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
