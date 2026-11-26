'use client'
// The reviewed Pattern A v2 agency page, shown exactly as designed under the site header.
// It lives as a static page in /public/agency-a and reports its height so it reads as part of this page.
import { useEffect, useRef, useState } from 'react'

const SRC = '/agency-a/index.html'
// older links point at #inquiry; the designed page calls its form #contact
const ALIAS: Record<string, string> = { '#inquiry': '#contact' }

export default function AgencyEmbed() {
  const ref = useRef<HTMLIFrameElement>(null)
  const [h, setH] = useState<number | null>(null)

  useEffect(() => {
    // the embed can finish loading before this runs, so the deep link is sent on its first message
    let pending = location.hash ? ALIAS[location.hash] || location.hash : ''
    const onMsg = (e: MessageEvent) => {
      const f = ref.current
      if (!f || e.source !== f.contentWindow || e.origin !== location.origin) return
      const d = e.data as { agencyH?: number; agencyTo?: number }
      if (typeof d.agencyH === 'number') {
        setH(d.agencyH)
        if (pending) {
          const sel = pending
          pending = ''
          setTimeout(() => f.contentWindow?.postMessage({ agencyFind: sel }, location.origin), 400)
        }
      }
      if (typeof d.agencyTo === 'number') {
        const top = f.getBoundingClientRect().top + window.scrollY + d.agencyTo - 12
        window.scrollTo({ top, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
      }
    }
    addEventListener('message', onMsg)
    return () => removeEventListener('message', onMsg)
  }, [])

  return (
    <iframe
      ref={ref}
      src={SRC}
      title="MegaEvolution agency"
      style={{ display: 'block', width: '100%', height: h ? `${h}px` : '100vh', border: 0 }}
    />
  )
}
