'use client'
// Raw vs edited, one frame. Drag (or use arrow keys on) the handle to swipe between them.
// Placeholder: a still photo plays both parts until real sample clips are supplied.
import { useEffect, useState } from 'react'
import { PlatformIcon } from '../Icon'

export type SwipeSample = { img: string; hook: string; caption: string; platform: string; label?: string; time?: string }

export default function SwipeCompare({ s, auto = false, size = 'md' }: { s: SwipeSample; auto?: boolean; size?: 'md' | 'lg' }) {
  const [pos, setPos] = useState(34)
  const [touched, setTouched] = useState(false)

  // a slow back-and-forth until someone grabs the handle, so the swipe reads as interactive
  useEffect(() => {
    if (!auto || touched || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let flip = false
    const t = setInterval(() => { flip = !flip; setPos(flip ? 16 : 52) }, 2600)
    return () => clearInterval(t)
  }, [auto, touched])

  const words = s.caption.split(' ')
  return (
    <div className={`sw sw--${size} ${auto && !touched ? 'sw--auto' : ''}`} style={{ ['--p' as string]: `${pos}%` }}>
      <div className="sw__raw" aria-hidden="true">
        <img src={s.img} alt="" loading="lazy" decoding="async" />
        <span className="sw__rec"><i />REC {s.time || '00:42'}</span>
        <span className="sw__tag">Raw</span>
      </div>
      <div className="sw__edit" aria-hidden="true">
        <img src={s.img} alt="" loading="lazy" decoding="async" />
        <span className="sw__plat"><PlatformIcon name={s.platform} size={12} mono /></span>
        <span className="sw__hook">{s.hook}</span>
        <span className="sw__cap">{words.map((w, i) => <b key={i} style={{ animationDelay: `${i * 0.45}s`, ['--n' as string]: words.length }}>{w}</b>)}</span>
        <span className="sw__bar"><i /></span>
        <span className="sw__tag sw__tag--ed">Edited</span>
      </div>
      <span className="sw__handle" aria-hidden="true"><i /></span>
      <input
        className="sw__range" type="range" min={0} max={100} value={pos}
        aria-label={`Swipe between the raw clip and the edited video${s.label ? `: ${s.label}` : ''}`}
        onChange={(e) => { setTouched(true); setPos(Number(e.target.value)) }}
        onPointerDown={() => setTouched(true)}
      />
      {s.label ? <span className="sw__label">{s.label}</span> : null}
    </div>
  )
}
