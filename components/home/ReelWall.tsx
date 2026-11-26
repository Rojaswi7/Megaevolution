'use client'
// Hero visual: a still collage of 10 campaign posts and reels in mixed sizes. Every 8 seconds
// the tiles swap to other campaigns, one after another. No movement for reduced-motion users.
import { useEffect, useState } from 'react'
import { PlatformIcon } from '../Icon'

export type ReelItem = { handle: string; name: string; place: string; caption: string; tone: number; platform: string; followers: string; from: string; video?: string; poster?: string; photo?: string; kind?: string }

// grid shape for the 10 tiles (4 × 4 cells): one large, two tall, one wide, six small
const SHAPES = ['big', 'sm', 'tall', 'sm', 'wide', 'sm', 'tall', 'sm', 'sm', 'sm']
const EVERY = 8000

function Tile({ it, shape, delay }: { it: ReelItem; shape: string; delay: number }) {
  return (
    <div className={`rc__tile rc__tile--${shape} tone-${it.tone}`} style={{ animationDelay: `${delay}ms` }}>
      {it.photo ? <img className="rc__img" src={it.photo} alt="" loading="lazy" decoding="async" /> : null}
      <span className="rc__top">
        <span className="rc__plat"><PlatformIcon name={it.platform} size={12} />{it.followers}</span>
        {it.kind ? <span className="rc__kind">{it.kind}</span> : null}
      </span>
      <span className="rc__who"><b>{it.handle}</b><small>{it.place}</small></span>
    </div>
  )
}

export default function ReelWall({ items }: { items: ReelItem[] }) {
  const [round, setRound] = useState(0)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => { if (!document.hidden) setRound((r) => r + 1) }, EVERY)
    return () => clearInterval(t)
  }, [])
  const shift = (round * 7) % items.length
  return (
    <div className="rc" aria-hidden="true">
      {SHAPES.map((shape, i) => {
        const it = items[(i + shift) % items.length]
        // the key changes each round, so every tile replays its fade-in with its own delay
        return <Tile key={`${round}-${i}`} it={it} shape={shape} delay={round ? i * 120 : 0} />
      })}
    </div>
  )
}
