'use client'
// Frame of the /design-system pages: the page list with its sections on the left, and a light / dark
// switch that re-colours every sample (it sets data-mode on the wrapper, nothing else).
import { useState, type ReactNode } from 'react'
import Link from 'next/link'
import type { DocPage } from './nav'

type Mode = 'light' | 'dark'
type NavPage = DocPage & { href: string }

export default function DsShell({ pages, current, children }: { pages: readonly NavPage[]; current: string; children: ReactNode }) {
  const [mode, setMode] = useState<Mode | null>(null)
  return (
    <div className="doc" data-mode={mode ?? undefined}>
      <div className="wrap doc-layout">
        <aside className="doc-side" aria-label="Design system">
          <div className="ds-seg" role="group" aria-label="Preview mode">
            <button type="button" aria-pressed={mode === 'light'} onClick={() => setMode('light')}>Light</button>
            <button type="button" aria-pressed={mode === 'dark'} onClick={() => setMode('dark')}>Dark</button>
          </div>
          <ul className="doc-nav">
            {pages.map((p) => (
              <li key={p.path}>
                <Link href={p.href} aria-current={p.path === current ? 'page' : undefined} prefetch={false}>{p.label}</Link>
                {p.path === current && <ol>{p.sections.map(([id, label]) => <li key={id}><a href={`#${id}`}>{label}</a></li>)}</ol>}
              </li>
            ))}
          </ul>
        </aside>
        <div className="doc-main">{children}</div>
      </div>
    </div>
  )
}
