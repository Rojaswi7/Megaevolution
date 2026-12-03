'use client'
// Hero visual: a tidy grid of six campaign posts, all the same shape, each with one small label.
// Every 8 seconds the tiles swap to other campaigns, one after another. No movement for reduced-motion users.
import { useEffect, useState } from 'react'
import { PlatformIcon } from '../Icon'

export type ReelItem = { handle: string; name: string; place: string; caption: string; tone: number; platform: string; followers: string; from: string; video?: string; poster?: string; photo?: string; kind?: string }

const TILES = 6
const EVERY = 8000

export default function ReelWall({ items }: { items: ReelItem[] }) {
  const [round, setRound] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => { if (!document.hidden) setRound((r) => r + 1) }, EVERY)
    return () => clearInterval(t)
  }, [])
  const shift = (round * TILES) % items.length
  return (
    <div className="hw" aria-hidden="true">
      {Array.from({ length: TILES }, (_, i) => {
        const it = items[(i + shift) % items.length]
        // the key changes each round, so every tile replays its fade-in with its own delay
        return (
          <div key={`${round}-${i}`} className="hw__tile" style={{ animationDelay: `${round ? i * 120 : 0}ms` }}>
            {it.photo ? <img src={it.photo} alt="" decoding="async" /> : null}
            <span className="hw__cap"><PlatformIcon name={it.platform} size={12} />{it.place}</span>
          </div>
        )
      })}
    </div>
  )
}
