'use client'
// Raw vs edited, one frame. The edit wipes across the whole frame; drag (or arrow keys) to scrub.
// `simple`: a plain photo card that wipes from raw to edited on hover or tap, no overlays.
// Placeholder: a still photo plays both parts until real sample clips are supplied.
import { useEffect, useState } from 'react'
import { PlatformIcon } from '../Icon'

export type SwipeSample = { img: string; hook: string; caption: string; platform: string; label?: string; time?: string }

export default function SwipeCompare({ s, auto = false, size = 'md', simple = false, delay = 0 }: { s: SwipeSample; auto?: boolean; size?: 'md' | 'lg'; simple?: boolean; delay?: number }) {
  const [pos, setPos] = useState(0)
  const [touched, setTouched] = useState(false)
  const [on, setOn] = useState(false)

  // full wipes: all raw, then all edited, until someone grabs the handle
  useEffect(() => {
    if (!auto || touched || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raw = false
    let t: ReturnType<typeof setInterval> | undefined
    const start = setTimeout(() => {
      t = setInterval(() => { raw = !raw; setPos(raw ? 100 : 0) }, 3400)
    }, delay)
    return () => { clearTimeout(start); if (t) clearInterval(t) }
  }, [auto, touched, delay])

  if (simple) {
    return (
      <button type="button" className={`sw sw--simple ${on ? 'is-on' : ''}`} onClick={() => setOn(!on)} aria-pressed={on} aria-label={`${s.label || 'Sample'}: show the ${on ? 'raw clip' : 'edited video'}`}>
        <span className="sw__raw" aria-hidden="true"><img src={s.img} alt="" loading="lazy" decoding="async" /></span>
        <span className="sw__edit" aria-hidden="true"><img src={s.img} alt="" loading="lazy" decoding="async" /></span>
        <span className="sw__state" aria-hidden="true"><i>Raw</i><i>Edited</i></span>
        <span className="sw__plat"><PlatformIcon name={s.platform} size={12} mono /></span>
      </button>
    )
  }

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
        <span className="sw__cap">{words.map((w, i) => <b key={i} style={{ animationDelay: `${i * 0.45}s` }}>{w}</b>)}</span>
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
    </div>
  )
}
