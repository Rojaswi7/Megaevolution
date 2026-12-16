// Home: a slowly scrolling row of creators (photo, handle, place, reach, starting rate) instead of the
// full search grid. The full search lives on /creators.
import Link from 'next/link'
import { href } from '@/data/site'
import type { Creator } from '@/data/creators'
import { categoryBySlug } from '@/data/categories'
import { compact, localMoney } from '@/lib/format'
import { Flag, PlatformIcon, Arrow } from '../Icon'
import { SaveButton } from '../client'

export default function CreatorStrip({ lang, creators, total }: { lang: string; creators: Creator[]; total: number }) {
  return (
    <div className="cs6">
      <div className="cs6__head">
        <h2 className="h2" id="h-results">Creators on <span className="it it--inline">MegaEvolution</span></h2>
        <Link className="tlink" href={href(lang, '/creators')} data-cta="home_strip_all" prefetch={false}>See all {total} creators<Arrow size={15} /></Link>
      </div>
      <div className="cs6__row">
      <ul className="cs6__track">
        {[...creators.slice(0, 12), ...creators.slice(0, 12)].map((c, i) => (
          <li key={c.handle + i} aria-hidden={i >= 12 || undefined}>
            <Link className="cs6__card" href={href(lang, `/@${c.handle}`)} data-cta="home_strip_creator" prefetch={false} tabIndex={i >= 12 ? -1 : undefined}>
              <span className="cs6__ph">
                <img src={`/sample/p${((i % 12) + 4) % 12 + 1}.jpg`} alt="" loading="lazy" decoding="async" />
                <span className="cs6__plat"><PlatformIcon name={c.platforms[0].platform} size={12} />{compact(c.followers)}</span>
              </span>
              <span className="cs6__meta">
                <b>@{c.handle}</b>
                <small><Flag market={c.market} />{categoryBySlug[c.category].label} · {c.city}</small>
                <em>from {localMoney(c.rateLocal, c.currency)}</em>
              </span>
            </Link>
            {i < 12 ? <span className="cs6__save"><SaveButton handle={c.handle} /></span> : null}
          </li>
        ))}
      </ul>
      </div>
    </div>
  )
}
