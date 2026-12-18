'use client'
// Frame of the /design-system page: section list on the left and a light / dark switch that
// re-colours every sample on the page (it sets data-mode on the wrapper, nothing else).
import { useState, type ReactNode } from 'react'
import { Icon } from '../Icon'

type Mode = 'light' | 'dark'

export default function DsShell({ sections, children }: { sections: readonly (readonly [string, string])[]; children: ReactNode }) {
  const [mode, setMode] = useState<Mode | null>(null)
  return (
    <div className="ds" data-mode={mode ?? undefined}>
      <div className="wrap ds-layout">
        <aside className="ds-side" aria-label="Design system sections">
          <div className="ds-mode" role="group" aria-label="Preview mode">
            <button type="button" aria-pressed={mode === 'light'} onClick={() => setMode('light')}><Icon name="sun" size={14} />Light</button>
            <button type="button" aria-pressed={mode === 'dark'} onClick={() => setMode('dark')}><Icon name="moon" size={14} />Dark</button>
          </div>
          <ol className="ds-nav">
            {sections.map(([id, label], i) => <li key={id}><a href={`#${id}`}><span>{String(i + 1).padStart(2, '0')}</span>{label}</a></li>)}
          </ol>
        </aside>
        <div className="ds-main">{children}</div>
      </div>
    </div>
  )
}
