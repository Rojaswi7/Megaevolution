// Case studies listing. Only the public figures in data/cases.ts are shown.
import Link from 'next/link'
import '@/styles/cases2.css'
import { PROOF, CTA, href } from '@/data/site'
import { CASES } from '@/data/cases'
import { marketBySlug } from '@/data/markets'
import { pageMeta, itemListLd } from '@/lib/seo'
import { Cta, TLink, JsonLd, Breadcrumbs, StickyCta } from '@/components/ui'
import { Arrow, Flag } from '@/components/Icon'

type P = { params: Promise<{ lang: string }> }
const PATH = '/case-studies'

export async function generateMetadata({ params }: P) {
  const { lang } = await params
  return pageMeta({
    lang, path: PATH, title: 'Influencer Marketing Case Studies — JINRO, Rejuran and More',
    description: 'Real campaign results: 670 creators in 14 countries for JINRO, +1,502% TikTok Shop GMV for Rejuran in the Philippines, and 10× sales volume for a beauty company in one month.',
  })
}

// JINRO uses a post from the campaign; the others use unbranded stand-in photos for now.
const PHOTO: Record<string, { src: string; pos: string }> = {
  'jinro-14-countries': { src: '/agency-a/img/p3.jpg', pos: '50% 18%' },
  'rejuran-philippines-tiktok-shop': { src: '/sample/c13.jpg', pos: '50% 50%' },
  'beauty-company-p': { src: '/sample/c12.jpg', pos: '50% 30%' },
  'beauty-brand-r': { src: '/sample/c7.jpg', pos: '50% 30%' },
}

export default async function CaseStudies({ params }: P) {
  const { lang } = await params
  return (
    <>
      <JsonLd data={itemListLd(CASES.map((c) => ({ name: c.title, url: `${PATH}/${c.slug}` })))} />
      <div className="wrap">
        <Breadcrumbs lang={lang} items={[{ name: 'Case studies', path: PATH }]} />
        <header className="cs2h">
          <div>
            <p className="eyebrow">Case studies</p>
            <h1 className="cs2h__h">Real campaigns, <span className="it">real results.</span></h1>
            <p className="cs2h__lede">What each brand wanted, and what it got.</p>
          </div>
          <ul className="cs2-tot" aria-label="Across all campaigns">
            <li><b>{PROOF.creators}</b><span>creators worked with</span></li>
            <li><b>{PROOF.views}</b><span>views</span></li>
            <li><b>{PROOF.engagement}</b><span>avg. engagement, paid posts</span></li>
          </ul>
        </header>

        <section className="cs2-grid" aria-label="All case studies">
          {CASES.map((c) => {
            const [lead, ...rest] = c.stats
            const markets = c.markets.map((s) => marketBySlug[s]).filter(Boolean)
            const ph = PHOTO[c.slug] || { src: '/sample/c4.jpg', pos: '50% 50%' }
            return (
              <article className="cs2c" key={c.slug}>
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
                  <h2 className="cs2c__h"><Link className="cs2c__link" href={href(lang, `${PATH}/${c.slug}`)} data-cta="case_tile_open" prefetch={false}>{c.client}</Link></h2>
                  <p className="cs2c__sum">{c.summary}</p>
                  {rest.length ? <ul className="cs2c__stats">{rest.map((s) => <li key={s.label}><b>{s.value}</b><span>{s.label}</span></li>)}</ul> : null}
                  {c.feedback ? <blockquote className="cs2c__q">{c.feedback}{c.feedbackBy ? <cite>{c.feedbackBy}</cite> : null}</blockquote> : null}
                  <span className="cs2c__go">Read the case<Arrow size={15} /></span>
                </div>
              </article>
            )
          })}
        </section>

        <section className="cs2-next" aria-label="Start a campaign">
          <p className="cs2-next__t"><b>Your brand <span className="it">could be case 05.</span></b><span>Tell us the product and markets. We reply within one business day.</span></p>
          <Cta lang={lang} to="/about-agency#inquiry" cta="cases_explore_options">{CTA.agency}</Cta>
          <TLink lang={lang} to="/creators" cta="cases_to_search">Or search creators yourself</TLink>
        </section>
      </div>

      <StickyCta lang={lang} to="/about-agency#inquiry" cta="agency_inquiry" label={CTA.agency} />
    </>
  )
}
