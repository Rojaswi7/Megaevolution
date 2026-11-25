// Main page on the canvas shell, in the reviewed Pattern A v2 order: navy hero with the search
// → client logos → cases and client quotes → creators (the live search) → usual way vs us →
// three ways in (split) with the tools → markets → the brief → FAQ. Every canvas closes with
// one next click.
import Link from 'next/link'
import '@/styles/cases.css'
import '@/styles/agency2.css'
import '@/styles/pg-home.css'
import { href, CLIENT_LOGOS, PROOF, CTA } from '@/data/site'
import { CREATORS, FEATURED, creatorsIn } from '@/data/creators'
import { categoryBySlug } from '@/data/categories'
import { MARKETS } from '@/data/markets'
import { TOOLS } from '@/data/tools'
import { HOME_CASES } from '@/data/cases'
import { HOME_FAQ } from '@/data/faq'
import { pageMeta, orgLd, websiteLd } from '@/lib/seo'
import { JsonLd, StickyCta, RoadmapTag } from '@/components/ui'
import { Canvas, CanvasSplit, CvHead, ArrowCta, CvCta } from '@/components/canvas'
import { Icon, Arrow } from '@/components/Icon'
import { CaseTile } from '@/components/CaseTile'
import CreatorExplorer, { HeroSearch, QuickChip } from '@/components/CreatorExplorer'
import MarketMap from '@/components/MarketMap'
import BriefForm from '@/components/home/BriefForm'
import FaqCards from '@/components/home/FaqCards'
import Testimonials from '@/components/home/Testimonials'
import RotatingMarket from '@/components/agency/RotatingMarket'
import { compact, localMoney } from '@/lib/format'

type P = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: P) {
  const { lang } = await params
  return pageMeta({
    lang, path: '/',
    title: 'Find and Book Local Creators in Any Market — Influencer Marketing',
    description: 'Search TikTok, Instagram and YouTube creators in Korea, Japan, Vietnam, the Philippines and more. See rates up front, or let our local managers run the campaign.',
  })
}

const CHIPS = [
  { country: 'vietnam', category: 'beauty', label: 'Beauty · Vietnam' },
  { country: 'philippines', category: 'food', label: 'F & B · Philippines' },
  { country: 'japan', category: 'gaming', label: 'Gaming · Japan' },
  { country: 'korea', category: 'fashion', label: 'Fashion · Korea' },
]
const USUAL = ['Creators found one DM at a time', 'Rates you only learn after a week of emails', 'A different agency in every country', 'Videos edited by whoever is free', 'Reports that don’t line up']
const WITH_US = ['Every creator’s rate on their profile, before you message anyone', 'A local manager in each market when you want it run for you', 'One account for search, orders, editing and reports', 'Human editors who cut for TikTok, Reels and YouTube', 'One report across all markets']
const WAYS = [
  { t: 'Find creators yourself', d: 'Filter by country, category and platform. Rates are on every card.', to: '/creators', cta: 'home_way_search' },
  { t: 'Let our team run it', d: 'One account manager, and a local manager in every market.', to: '/about-agency', cta: 'home_way_agency' },
  { t: 'Get videos edited', d: 'Send raw footage, get short or long videos back, ready to post.', to: '/video-editing', cta: 'home_way_video' },
]

export default async function Home({ params }: P) {
  const { lang } = await params
  const names = MARKETS.map((m) => (m.id === 'us' ? 'the US' : m.short))

  // The home list gets a slice of the catalogue: the featured mix first, then
  // everything the quick chips can filter to, then the biggest accounts.
  const chipSets = CHIPS.flatMap((c) => creatorsIn(undefined, c.category).filter((x) => x.market === (c.country === 'vietnam' ? 'vn' : c.country === 'philippines' ? 'ph' : c.country === 'japan' ? 'jp' : 'kr')))
  const seen = new Set<string>()
  const slice = [...FEATURED, ...chipSets, ...[...CREATORS].sort((a, b) => b.followers - a.followers)].filter((c) => !seen.has(c.handle) && seen.add(c.handle)).slice(0, 48)
    .map(({ bio, captions, mcn, ...c }) => ({ ...c, bio: '', captions: [], mcn: null }))
  const faces = FEATURED.slice(0, 3).map((c, i) => ({
    handle: c.handle, place: `${categoryBySlug[c.category].label} · ${c.city}`, followers: compact(c.followers), from: localMoney(c.rateLocal, c.currency), tone: [7, 2, 3][i],
  }))
  const tools = TOOLS.filter((t) => !t.comingSoon).slice(0, 3)

  return (
    <>
      <JsonLd data={[orgLd(), websiteLd()]} />

      {/* hero: question headline, statement and buttons, then the search card and creator photos */}
      <Canvas tone="navy" className="cv--hero ag2-hero hm-hero" label="Find creators">
        <div className="ag2-hero__top">
          <div className="ag2-hero__h">
            <p className="cv-k">Creator marketing · {MARKETS.length} markets</p>
            <h1>Looking for creators in <RotatingMarket names={names} suffix="?" /></h1>
          </div>
          <div className="cv-side">
            <h2>See every rate up front.<span className="it">Book in a few clicks.</span></h2>
            <p>Local creators on TikTok, Instagram and YouTube. Search yourself, or let a local manager run the campaign.</p>
            <div className="cv-side__btns">
              <ArrowCta lang={lang} to="/creators" cta="hero_search_creators" size="lg">{CTA.search}</ArrowCta>
              <ArrowCta lang={lang} to="/about-agency#inquiry" cta="hero_to_agency" ghost>{CTA.agency}</ArrowCta>
            </div>
          </div>
        </div>

        <div className="ag2-collage">
          <div className="ag2-mk hm-find">
            <p className="cv-k">Creators on MegaEvolution <RoadmapTag status="dev" /></p>
            <p className="ag2-mk__n"><b>{PROOF.creators}</b> creators</p>
            <div className="hm-find__search"><HeroSearch lang={lang} action="navigate" /></div>
            <div className="hm-find__chips">
              {CHIPS.map((c) => <QuickChip key={c.label} lang={lang} country={c.country} category={c.category}>{c.label}</QuickChip>)}
            </div>
            <Link className="tlink" href={href(lang, '/creators')} data-cta="home_hero_browse" prefetch={false}>Browse every creator<Arrow size={15} /></Link>
          </div>
          {faces.map((f, i) => (
            <Link key={f.handle} href={href(lang, `/@${f.handle}`)} data-cta="home_hero_creator" prefetch={false}
              className={`ag2-ph ${i === 2 ? 'ag2-ph--tall' : i === 0 ? 'ag2-ph--a' : 'ag2-ph--b'} tone-${f.tone}`} aria-label={`@${f.handle}, ${f.place}, from ${f.from} (sample). TODO: real photo`}>
              {i === 2 ? <span className="ag2-ph__chip"><i />@{f.handle} · {f.followers}</span> : null}
              <span className="hm-face"><b>@{f.handle}</b><small>{f.place} · from {f.from}</small></span>
            </Link>
          ))}
        </div>
      </Canvas>

      {/* client logos */}
      <Canvas tight label="Brands we have worked with">
        <p className="ag2-logos">
          {CLIENT_LOGOS.map((l) => <b key={l} title={`${l} logo, TODO: real logo file`}>{l}</b>)}
          <span>+ Bibigo, Rejuran, Round Lab and more</span>
        </p>
      </Canvas>

      {/* cases and client quotes */}
      <Canvas tone="navy" id="proof" label="Case studies">
        <CvHead eyebrow="Case studies" title="Real campaigns.|Real sales.">
          {PROOF.views} views and {PROOF.engagement} average engagement on paid posts, from {PROOF.reports} campaign reports.
        </CvHead>
        <div className="cs-grid ag2-cases">{HOME_CASES.map((c, i) => <CaseTile key={c.slug} c={c} lang={lang} tone={(['dark', 'accent', 'dark'] as const)[i % 3]} />)}</div>
        <div className="ag2-quotes"><Testimonials lang={lang} /></div>
        <CvCta lang={lang} to="/case-studies" cta="home_all_cases" label="See all case studies" note="Every case in the same format: the goal, where it ran and what it delivered." />
      </Canvas>

      {/* the creator search itself */}
      <Canvas id="creators" label="Creators" className="hm-results">
        <CreatorExplorer lang={lang} creators={slice as any} total={CREATORS.length} pageSize={8} mode="home" initial={{ sort: 'featured' }}
          heading={<CvHead eyebrow="Creator search" title="Local creators,|for local audiences." />} />
      </Canvas>

      {/* usual way vs us */}
      <Canvas id="why" label="Why MegaEvolution">
        <CvHead eyebrow="Why MegaEvolution" title="One account.|Every market." />
        <div className="ag2-vs">
          <div className="ag2-vs__col">
            <p className="cv-k">The usual way</p>
            <ul>{USUAL.map((t) => <li key={t}><span className="ag2-vs__x"><Icon name="close" size={12} stroke={2.4} /></span>{t}</li>)}</ul>
          </div>
          <div className="ag2-vs__col ag2-vs__col--us on-dark">
            <p className="cv-k">With MegaEvolution</p>
            <ul>{WITH_US.map((t) => <li key={t}><span className="ag2-vs__ok"><Icon name="check" size={13} stroke={2.6} /></span>{t}</li>)}</ul>
          </div>
        </div>
        <CvCta lang={lang} to="/creators" cta="home_after_why" label={CTA.search} dark note="Or hand it to us: a reply within 24 hours from the manager who would run it." />
      </Canvas>

      {/* three ways in, and the tools */}
      <CanvasSplit id="help">
        <Canvas tone="navy" label="How can we help" className="ag2-how-l">
          <CvHead eyebrow="How can we help?" title="Three ways in.|Pick the one that fits." />
          <p className="ag2-how__lede">You can switch any time. Plenty of brands start with a search and hand the next campaign to a manager.</p>
          <ol className="ag2-shape hm-ways">
            {WAYS.map((w, i) => (
              <li key={w.t}>
                <Link href={href(lang, w.to)} data-cta={w.cta} prefetch={false}>
                  <span className="num">0{i + 1}</span><div><b>{w.t}</b><small>{w.d}</small></div><Arrow size={16} />
                </Link>
              </li>
            ))}
          </ol>
        </Canvas>
        <Canvas label="Tools" className="ag2-how-r">
          <p className="cv-k">The tools our own managers use</p>
          <ol className="ag2-run hm-tools">
            {tools.map((t, i) => (
              <li key={t.slug}>
                <span className="num">0{i + 1}</span>
                <div><Link href={href(lang, `/tools/${t.slug}`)} data-cta={`home_tool_${t.slug}`} prefetch={false}><b>{t.name}</b></Link><p>{t.job}</p></div>
              </li>
            ))}
          </ol>
          <div className="ag2-proof on-dark">
            <dl>
              <div><dt>creators worked with</dt><dd className="num">{PROOF.creators}</dd></div>
              <div><dt>views across our campaigns</dt><dd className="num">{PROOF.views}</dd></div>
              <div><dt>average engagement on paid posts</dt><dd className="num">{PROOF.engagement}</dd></div>
            </dl>
            <p>From {PROOF.reports} campaign reports · {PROOF.approvals.join(' · ')}</p>
          </div>
        </Canvas>
      </CanvasSplit>
      <div className="ag2-mid"><CvCta lang={lang} to="/tools" cta="home_all_tools" label="See all tools and plans" dark center note="Use one tool for a single job, or put the set on a plan." /></div>

      {/* markets */}
      <Canvas id="markets" label="Markets">
        <CvHead eyebrow="Markets" title="Every market,|run the same way.">Pick a country to see what people watch, where they shop and who would run your campaign.</CvHead>
        <MarketMap lang={lang} />
        <CvCta lang={lang} to="/markets" cta="home_all_markets" label="Compare all markets" dark note="Not sure where to start? We’ll help you choose." />
      </Canvas>

      {/* the brief */}
      <Canvas tone="navy" id="brief" label="Start a campaign" className="hm-brief">
        <CvHead eyebrow="Explore your campaign options" title="Let’s make|something happen.">No brief document needed. Tell us the product and the markets, and see which creators would fit.</CvHead>
        <BriefForm lang={lang} pool={CREATORS.map((c) => ({ handle: c.handle, name: c.name, tone: c.tone, market: c.market, category: c.category }))} />
        <ul className="hm-ok">{PROOF.approvals.map((a) => <li key={a}><Icon name="check" size={15} />{a}</li>)}</ul>
      </Canvas>

      {/* FAQ */}
      <Canvas id="faq" label="FAQ">
        <FaqCards lang={lang} items={HOME_FAQ} />
      </Canvas>

      <StickyCta lang={lang} to="/creators" cta="search_creators" label={CTA.search} />
    </>
  )
}
