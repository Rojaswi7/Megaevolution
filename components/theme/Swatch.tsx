'use client'
// One token on the /theme page: a sample of the value, its name, and the value it resolves to
// in the pane it sits in (light or dark).
import { useEffect, useRef, useState } from 'react'

export default function Swatch({ name, kind = 'color', note }: { name: string; kind?: 'color' | 'space' | 'radius' | 'shadow' | 'type'; note?: string }) {
  const ref = useRef<HTMLLIElement>(null)
  const [value, setValue] = useState('')
  useEffect(() => {
    if (ref.current) setValue(getComputedStyle(ref.current).getPropertyValue(name).trim())
  }, [name])

  const v = `var(${name})`
  return (
    <li className={`tm-sw tm-sw--${kind}`} ref={ref}>
      {kind === 'color' && <span className="tm-sw__chip" style={{ background: v }} />}
      {kind === 'space' && <span className="tm-sw__bar" style={{ width: v }} />}
      {kind === 'radius' && <span className="tm-sw__chip tm-sw__chip--line" style={{ borderRadius: v }} />}
      {kind === 'shadow' && <span className="tm-sw__chip tm-sw__chip--raised" style={{ boxShadow: v }} />}
      {kind === 'type' && <span className="tm-sw__type" style={{ fontSize: v }}>Aa</span>}
      <span className="tm-sw__txt"><code>{name}</code><small>{note || value}</small></span>
    </li>
  )
}
