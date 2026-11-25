// Market page, built for "influencer marketing [country]", on the canvas shell.
// Intro = market fact + season (data/markets.ts) + the public copy from the current site (strengths()).
import Link from 'next/link'
import { notFound } from 'next/navigation'
import '@/styles/agency.css'
import '@/styles/pg-proof.css'
import { href, LOCALES, CTA } from '@/data/site'
import { MARKETS, marketBySlug, strengths, LOGO_PLATFORMS } from '@/data/markets'
import { categoryBySlug } from '@/data/categories'
import { creatorsIn } from '@/data/creators'
import { CASES } from '@/data/cases'
import { pageMeta, serviceLd } from '@/lib/seo'
import { JsonLd, Breadcrumbs, StickyCta } from '@/components/ui'
import { Canvas, CvHead, ArrowCta, CvCta } from '@/components/canvas'
import { Flag, Icon, PlatformIcon, Arrow } from '@/components/Icon'
import { CreatorCard } from '@/components/CreatorCard'
import FaqCards from '@/components/home/FaqCards'
import ProofCase from '@/components/proof/ProofCase'

type P = { params: Promise<{ lang: string; country: string }> }
export const dynamicParams = false
export function generateStaticParams() {
  return LOCALES.flatMap((lang) => MARKETS.map((m) => ({ lang, country: m.slug })))
}

const logos = (list: string[]) => list.filter((p) => LOGO_PLATFORMS.includes(p))
const listText = (a: string[]) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0])
const CASE_TONES = ['navy', 'lime', 'deep'] as const

export async function generateMetadata({ params }: P) {
  const { lang, country } = await params
  const m = marketBySlug[country]
  if (!m) return {}
  return pageMeta({
    lang, path: `/markets/${m.slug}`,
    title: `Influencer Marketing in ${m.name} · ${m.watches.slice(0, 3).join(', ')} Creators`,
    description: `Run influencer campaigns in ${m.name} with a local manager in ${m.city}. See what ${m.adjective} audiences watch (${m.watches.slice(0, 3).join(', ')}), where they shop (${m.shops.slice(0, 2).join(', ')}) and which creators to book.`,
  })
}

export default async function MarketPage({ params }: P) {
  const { lang, country } = await params
  const m = marketBySlug[country]
  if (!m) notFound()
  const path = `/markets/${m.slug}`
  // some markets only have the generic template on the live site; use the copy only where it is market-specific
  const raw = strengths(m.id)
  const s = raw && !/^Why brands use us/.test(raw.summary || '') ? raw : null
  const creators = creatorsIn(m.id).slice(0, 8)
  const total = creatorsIn(m.id).length
  const cases = CASES.filter((c) => c.markets.includes(m.slug)).slice(0, 3)
  const cats = m.strong.map((c) => categoryBySlug[c])
  const talk = `/about-agency?market=${m.slug}#inquiry`
  const near = m.near.map((slug) => marketBySlug[slug]).filter(Boolean)

  const faq = [
    { q: `Which platforms matter most for influencer marketing in ${m.name}?`, a: `${listText(m.watches.slice(0, 3))} are the most watched, in that order.${m.watches.length > 3 ? ` ${listText(m.watches.slice(3))} also ${m.watches.length > 4 ? 'matter' : 'matters'} locally.` : ''} ${m.fact}` },
    { q: `Where do people in ${m.name} shop online?`, a: `Mostly on ${listText(m.shops)}. We link creator content to the shop your product is listed on.` },
    { q: `When should a campaign in ${m.name} run?`, a: `The biggest selling seasons are ${m.season}. Creators book up early for these, so plan ahead.` },
    { q: `Which creator categories are strongest in ${m.name}?`, a: `${listText(cats.map((c) => c.label))}. You can browse ${m.adjective} creators in each category, with starting rates in ${m.currency}.` },
  ]

  return (
    <>
      <JsonLd data={serviceLd({ name: `Influencer marketing in ${m.name}`, description: m.fact, path: href(lang, path), areaServed: [m.name] })} />

      {/* hero */}
      <Canvas tone="navy" label={`Influencer marketing in ${m.name}`}>
        <Breadcrumbs lang={lang} items={[{ name: 'Markets', path: '/markets' }, { name: m.name, path }]} />
        <div className="cv-head pp-hero">
          <div>
            <p className="cv-k pp-hero__k"><Flag market={m.id} />{m.city} · {m.langs.join(', ')}</p>
            <h1>Influencer marketing<span className="it">in {m.name}.</span></h1>
          </div>
          <div className="cv-side">
            <h2 className="pp-fact">{m.fact}</h2>
            {s?.summary ? <p>{s.summary}</p> : null}
            <div className="pp-side__btns">
              <ArrowCta lang={lang} to={`/creators/${m.slug}`} cta="market_search_creators">Search creators in {m.short}</ArrowCta>
              <ArrowCta lang={lang} to={talk} cta="market_talk_to_manager" ghost>Talk to our {m.short} manager</ArrowCta>
            </div>
          </div>
        </div>
        <div className="pp-glance" aria-label={`${m.name} at a glance`}>
          <section>
            <h2>What {m.short} watches</h2>
            <ol className="pp-rank">
              {m.watches.map((p, i) => <li key={p}><small>{i + 1}</small>{LOGO_PLATFORMS.includes(p) ? <PlatformIcon name={p} size={18} /> : null}{p}</li>)}
            </ol>
          </section>
          <section>
            <h2>Where {m.short} shops</h2>
            <ul className="pp-shops">{m.shops.map((x) => <li key={x}>{x}</li>)}</ul>
            <p>Biggest selling seasons: {m.season}.</p>
          </section>
          <section>
            <h2>Strongest categories</h2>
            <nav className="pp-cats" aria-label={`Creator categories in ${m.name}`}>
              {cats.map((c) => (
                <Link key={c.slug} href={href(lang, `/creators/${m.slug}/${c.slug}`)} data-cta="market_category_hub" prefetch={false}>
                  <span><Icon name={c.icon} size={17} />{c.label} creators</span><Arrow size={15} />
                </Link>
              ))}
            </nav>
          </section>
          <aside className="pp-mgr" aria-label="Local manager">
            <small role="img" aria-label="TODO: real photo">Photo · TODO: real photo</small>
            <b>{m.manager.role}</b>
            <span>Based in {m.city}. Works with {m.adjective} creators directly, in {m.langs[0]}.</span>
          </aside>
        </div>
      </Canvas>

      {/* creators */}
      <Canvas label={`${m.adjective} creators`}>
        <CvHead eyebrow={`Creators · ${total} in ${m.short}`} title={`${m.adjective} creators|you can book.`}>
          Starting rates are in {m.currency}, converted to your currency. {logos(m.watches).length ? `Covers ${listText(logos(m.watches))}.` : 'Local platforms are handled by our team.'}
        </CvHead>
        <div className="cgrid">{creators.map((c) => <CreatorCard key={c.handle} c={c} lang={lang} />)}</div>
        <CvCta lang={lang} to={`/creators/${m.slug}`} cta="market_all_creators" label={`Search creators in ${m.short}`} note="Sample profiles for the mockup." dark />
      </Canvas>

      {/* hard / different — copy from the current megaevolution.io market pages */}
      {s?.hard?.length && s?.different?.length ? (
        <Canvas label="On the ground">
          <CvHead eyebrow="On the ground" title={`What makes ${m.short} hard.|What we do about it.`} />
          <div className="pp-vs">
            <div><h3>What’s hard</h3><ul>{s.hard.map((t: string) => <li key={t}><i aria-hidden="true">×</i>{t}</li>)}</ul></div>
            <div className="is-us"><h3>What we do differently</h3><ul>{s.different.map((t: string) => <li key={t}><i aria-hidden="true"><Icon name="check" size={12} stroke={2.6} /></i>{t}</li>)}</ul></div>
          </div>
          <CvCta lang={lang} to={talk} cta="market_ground_cta" label={CTA.agency} note={`A reply within one business day, from our ${m.short} manager.`} dark />
        </Canvas>
      ) : null}

      {/* proof */}
      {cases.length ? (
        <Canvas tone="navy" label="Campaigns">
          <CvHead eyebrow="Case studies" title={`Campaigns that ran|in ${m.name}.`}>Same format for every case: what the brand wanted, where it ran, and what it delivered.</CvHead>
          <div className="pp-cases" style={{ ['--n' as string]: Math.min(cases.length, 3) }}>{cases.map((c, i) => <ProofCase key={c.slug} c={c} lang={lang} tone={CASE_TONES[i % 3]} />)}</div>
          <CvCta lang={lang} to="/case-studies" cta="market_all_cases" label="See all case studies" />
        </Canvas>
      ) : null}

      {/* talk to the manager */}
      <Canvas tone={cases.length ? 'white' : 'navy'} label={`Talk to our ${m.short} manager`}>
        <CvHead eyebrow={`Your manager in ${m.city}`} title={`Want someone in ${m.city}|to run it for you?`}>
          Our {m.short} manager casts the creators, localises the brief and gets the posts live. You talk to one account manager. No brief needed.
        </CvHead>
        <div className="cv-cta">
          <ArrowCta lang={lang} to={talk} cta="market_talk_to_manager_band" dark={!!cases.length}>Talk to our {m.short} manager</ArrowCta>
          <ArrowCta lang={lang} to="/about-agency#how" cta="market_how_we_work" ghost>How we work</ArrowCta>
          <p>No brief needed. A quick note on your product and goals is enough.</p>
        </div>
      </Canvas>

      {/* FAQ + nearby */}
      <Canvas label="Questions">
        <FaqCards lang={lang} items={faq} title={`${m.name},|in short.`} />
        <nav className="pp-chips" aria-label="Nearby markets">
          {near.map((n) => (
            <Link key={n.id} href={href(lang, `/markets/${n.slug}`)} data-cta="market_nearby" prefetch={false}><Flag market={n.id} />Influencer marketing in {n.name}</Link>
          ))}
          <Link href={href(lang, '/markets')} data-cta="market_all_markets" prefetch={false}>All markets</Link>
        </nav>
      </Canvas>

      <StickyCta lang={lang} to={`/creators/${m.slug}`} cta="search_creators_in_country" label={`Search creators in ${m.short}`} />
    </>
  )
}
