'use client'
// Hero visual: a tidy grid of six campaign posts. It is gently alive: every couple of seconds ONE tile
// cross-fades to another campaign, each photo drifts in a very slow zoom, and a tile lifts on hover.
// Reduced motion: nothing moves.
import { useEffect, useState } from 'react'
import { PlatformIcon } from '../Icon'

export type ReelItem = { handle: string; name: string; place: string; caption: string; tone: number; platform: string; followers: string; from: string; video?: string; poster?: string; photo?: string; kind?: string }

const TILES = 6
const EVERY = 2400
// the order in which tiles change, so neighbours do not swap one after another
const ORDER = [0, 4, 2, 3, 1, 5]

export default function ReelWall({ items }: { items: ReelItem[] }) {
  // which item each tile shows; `tick` counts swaps
  const [slots, setSlots] = useState<number[]>(() => Array.from({ length: TILES }, (_, i) => i))
  const [tick, setTick] = useState(0)

  useEffect(() => {
    if (items.length <= TILES || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => { if (!document.hidden) setTick((n) => n + 1) }, EVERY)
    return () => clearInterval(t)
  }, [items.length])

  useEffect(() => {
    if (!tick) return
    setSlots((cur) => {
      const tile = ORDER[(tick - 1) % TILES]
      // the next item that is not on screen right now
      let next = (Math.max(...cur) + 1) % items.length
      while (cur.includes(next)) next = (next + 1) % items.length
      const out = [...cur]; out[tile] = next
      return out
    })
  }, [tick, items.length])

  return (
    <div className="hw" aria-hidden="true">
      {slots.map((idx, i) => {
        const it = items[idx]
        return (
          <div key={i} className="hw__tile">
            {/* the key changes when the tile swaps, so the new photo fades in over the old one */}
            <div key={idx} className="hw__face" style={{ animationDelay: `0s, ${(i % 3) * -3}s` }}>
              {it.photo ? <img src={it.photo} alt="" decoding="async" /> : null}
              <span className="hw__cap"><PlatformIcon name={it.platform} size={12} />{it.place}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
