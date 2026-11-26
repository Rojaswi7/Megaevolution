// Case study card with a photo: the headline result on the image, then who, one line, the other
// numbers and the client's words. Used on /case-studies and the agency page.
import Link from 'next/link'
import { href } from '@/data/site'
import type { CaseStudy } from '@/data/cases'
import { marketBySlug } from '@/data/markets'
import { Arrow, Flag } from './Icon'

// JINRO uses a post from the campaign; the others use unbranded stand-in photos for now.
const PHOTO: Record<string, { src: string; pos: string }> = {
  'jinro-14-countries': { src: '/agency-a/img/p3.jpg', pos: '50% 18%' },
  'rejuran-philippines-tiktok-shop': { src: '/sample/c13.jpg', pos: '50% 50%' },
  'beauty-company-p': { src: '/sample/c12.jpg', pos: '50% 30%' },
  'beauty-brand-r': { src: '/sample/c7.jpg', pos: '50% 30%' },
}

export function CasePhotoCard({ c, lang, as: H = 'h2' }: { c: CaseStudy; lang: string; as?: 'h2' | 'h3' }) {
  const [lead, ...rest] = c.stats
  const markets = c.markets.map((s) => marketBySlug[s]).filter(Boolean)
  const ph = PHOTO[c.slug] || { src: '/sample/c4.jpg', pos: '50% 50%' }
  return (
    <article className="cs2c">
      <div className="cs2c__ph">
        <img src={ph.src} alt="" loading="lazy" decoding="async" style={{ objectPosition: ph.pos }} />
        <span className="cs2c__no">Case {c.no}</span>
        {markets.length ? <span className="cs2c__flags" aria-label="Markets">{markets.map((m) => <Flag key={m.id} market={m.id} title={m.name} />)}</span> : null}
        {lead ? <p className="cs2c__big"><b>{lead.value}</b><span>{lead.label}</span></p> : null}
      </div>
      <div className="cs2c__bd">
        <p className="cs2c__meta">
          {c.category ? <span>{c.category}</span> : null}
          {c.origin || c.target ? <span>{[c.origin, c.target].filter(Boolean).join(' → ')}</span> : null}
        </p>
        <H className="cs2c__h"><Link className="cs2c__link" href={href(lang, `/case-studies/${c.slug}`)} data-cta="case_tile_open" prefetch={false}>{c.client}</Link></H>
        <p className="cs2c__sum">{c.summary}</p>
        {rest.length ? <ul className="cs2c__stats">{rest.map((s) => <li key={s.label}><b>{s.value}</b><span>{s.label}</span></li>)}</ul> : null}
        {c.feedback ? <blockquote className="cs2c__q">{c.feedback}{c.feedbackBy ? <cite>{c.feedbackBy}</cite> : null}</blockquote> : null}
        <span className="cs2c__go">Read the case<Arrow size={15} /></span>
      </div>
    </article>
  )
}
