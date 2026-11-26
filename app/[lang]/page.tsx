// Main page. Section order follows the brief: hero with search → creator results →
// logos → splitter → market map → tools → Studio → proof → Connect your AI →
// creators & MCNs → FAQ → final CTA. Every section ends with the next click.
import Link from 'next/link'
import { href, CLIENT_LOGOS, PROOF, CTA, MCP_URL } from '@/data/site'
import { CREATORS, FEATURED, creatorsIn } from '@/data/creators'
import { CATEGORIES, categoryBySlug } from '@/data/categories'
import { MARKETS } from '@/data/markets'
import ReelWall from '@/components/home/ReelWall'
import ToolsShowcase from '@/components/home/ToolsShowcase'
import BeforeAfter from '@/components/home/BeforeAfter'
import BriefForm from '@/components/home/BriefForm'
import FaqCards from '@/components/home/FaqCards'
import CreatorStrip from '@/components/home/CreatorStrip'
import Testimonials from '@/components/home/Testimonials'
import { TOOLS } from '@/data/tools'
import { HOME_CASES } from '@/data/cases'
import { STUDIO, TOOL_FROM } from '@/data/pricing'
import { HOME_FAQ } from '@/data/faq'
import { pageMeta, orgLd, websiteLd } from '@/lib/seo'
import { Cta, TLink, SectionHead, Faq, JsonLd, RoadmapTag, StickyCta, Trust, Stat } from '@/components/ui'
import { Icon, Arrow, Flag, PlatformIcon } from '@/components/Icon'
import { Thumb, Avatar, Verified } from '@/components/CreatorCard'
import CreatorExplorer, { HeroSearch, QuickChip } from '@/components/CreatorExplorer'
import MarketMap from '@/components/MarketMap'
import { Money } from '@/components/Money'
import { CaseCard } from '@/components/CaseCard'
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

const PROMPTS = [
  'Find 10 beauty creators in Vietnam under $300 with 5%+ engagement.',
  'Which of my open orders are waiting on a draft?',
  'Draft a reply to @minh.beauty asking for one more revision.',
]

// Sample campaign media for the hero wall. Names are made up; the media is placeholder stock photography.
const CAMPAIGN_WALL = [
  { handle: 'Serum launch', place: 'Beauty · Vietnam', platform: 'TikTok', followers: '1.2M', kind: 'Reel' },
  { handle: 'Glow kit unboxing', place: 'Beauty · Korea', platform: 'Instagram', followers: '640K', kind: 'Reel' },
  { handle: 'Night routine', place: 'Beauty · Japan', platform: 'YouTube', followers: '880K', kind: 'Short' },
  { handle: 'Street food week', place: 'F & B · Thailand', platform: 'TikTok', followers: '2.1M', kind: 'Reel' },
  { handle: 'Pizza drop', place: 'F & B · Philippines', platform: 'TikTok', followers: '930K', kind: 'LIVE' },
  { handle: 'Fall lookbook', place: 'Fashion · Korea', platform: 'Instagram', followers: '410K', kind: 'Post' },
  { handle: 'Mall haul', place: 'Fashion · Indonesia', platform: 'TikTok', followers: '1.6M', kind: 'Reel' },
  { handle: 'Earbuds review', place: 'Tech · US', platform: 'YouTube', followers: '720K', kind: 'Video' },
  { handle: 'Phone camera test', place: 'Tech · Japan', platform: 'YouTube', followers: '1.1M', kind: 'Short' },
  { handle: 'Sneaker drop', place: 'Fashion · Brazil', platform: 'Instagram', followers: '530K', kind: 'Reel' },
  { handle: 'Desk setup', place: 'Lifestyle · Europe', platform: 'YouTube', followers: '300K', kind: 'Video' },
  { handle: 'Summer edit', place: 'Fashion · Mexico', platform: 'Instagram', followers: '460K', kind: 'Post' },
  { handle: 'Lip tint swatches', place: 'Beauty · China', platform: 'TikTok', followers: '2.4M', kind: 'Reel' },
  { handle: 'Healthy lunch', place: 'F & B · Vietnam', platform: 'TikTok', followers: '780K', kind: 'Reel' },
]

export default async function Home({ params }: P) {
  const { lang } = await params

  // The home list gets a slice of the catalogue: the featured mix first, then
  // everything the quick chips can filter to, then the biggest accounts.
  const chipSets = CHIPS.flatMap((c) => creatorsIn(undefined, c.category).filter((x) => x.market === (c.country === 'vietnam' ? 'vn' : c.country === 'philippines' ? 'ph' : c.country === 'japan' ? 'jp' : 'kr')))
  const seen = new Set<string>()
  const slice = [...FEATURED, ...chipSets, ...[...CREATORS].sort((a, b) => b.followers - a.followers)].filter((c) => !seen.has(c.handle) && seen.add(c.handle)).slice(0, 48)
    .map(({ bio, captions, mcn, ...c }) => ({ ...c, bio: '', captions: [], mcn: null }))
  // hero wall: sample campaign posts and reels (stock photos, to be replaced with real campaign media)
  const wall = CAMPAIGN_WALL.map((w, i) => ({ ...w, name: w.handle, caption: '', tone: i % 8, from: '', photo: `/sample/c${i + 1}.jpg` }))

  return (
    <>
      <JsonLd data={[orgLd(), websiteLd()]} />

      {/* 1 — hero: headline and search on the left, an ordered wall of creator posts on the right */}
      <section className="hero3 on-dark">
        <div className="wrap hero3__grid">
          <div className="hero3__copy">
            <p className="eyebrow">Creator marketing · 11 markets</p>
            <h1 className="h1">Find creators<span className="it">your customers watch.</span></h1>
            <p className="lede">Local TikTok, Instagram and YouTube creators, with rates up front.</p>
            <HeroSearch lang={lang} />
            <div className="hero3__quick">
              {CHIPS.map((c) => <QuickChip key={c.label} lang={lang} country={c.country} category={c.category}>{c.label}</QuickChip>)}
            </div>
            <p className="hero3__alt">
              <span>Done for you: <TLink lang={lang} to="/about-agency" cta="hero_to_agency">Agency</TLink></span>
              <span>Just the edit: <TLink lang={lang} to="/video-editing" cta="hero_to_video">Video Editing</TLink></span>
            </p>
          </div>
          <ReelWall items={wall} />
        </div>
      </section>

      {/* 2 — creator search results, directly below the hero */}
      <section className="wrap sec--tight home-results" aria-labelledby="h-results">
        <CreatorStrip lang={lang} creators={slice.slice(0, 12) as typeof CREATORS} total={CREATORS.length} />
      </section>

      {/* 3 — logo strip */}
      <section className="wrap logos" aria-label="Brands we have worked with">
        <p className="eyebrow eyebrow--plain">Brands we’ve worked with</p>
        <ul>
          {CLIENT_LOGOS.map((l) => <li key={l} title={`${l} logo — TODO: real logo file`}>{l}</li>)}
        </ul>
      </section>

      {/* 4 — how can we help */}
      <section className="wrap sec" id="help">
        <SectionHead eyebrow="How can we help?" title="Three ways in.|Pick one.">Switch any time.</SectionHead>
        <div className="split">
          <Link className="split__card" href={href(lang, '/creators')} data-cta="splitter_find_creators" prefetch={false}>
            <span className="split__k">Do it yourself</span>
            <h3 className="h2">Find creators yourself</h3>
            <p>Filter by country, category and platform. Every card shows the rate.</p>
            <ul className="split__mini" aria-hidden="true">{FEATURED.slice(0, 4).map((c) => <li key={c.handle}><Avatar c={c} size={34} /></li>)}<li className="split__n">+{PROOF.creators.replace('+', '')}</li></ul>
            <span className="tlink">{CTA.search}<Arrow size={15} /></span>
          </Link>
          <Link className="split__card split__card--dark" href={href(lang, '/about-agency')} data-cta="splitter_agency" prefetch={false}>
            <span className="split__k">Done for you</span>
            <h3 className="h2">Let our team run it</h3>
            <p>One account manager, plus a local manager in every market.</p>
            <ul className="split__flags" aria-hidden="true">{['kr', 'jp', 'vn', 'ph', 'th', 'id', 'us', 'mx', 'br'].map((m) => <li key={m}><Flag market={m} /></li>)}</ul>
            <span className="tlink">{CTA.agency}<Arrow size={15} /></span>
          </Link>
          <Link className="split__card split__card--accent" href={href(lang, '/video-editing')} data-cta="splitter_video" prefetch={false}>
            <span className="split__k">Just the edit</span>
            <h3 className="h2">Get videos edited</h3>
            <p>Send raw footage, get ready-to-post videos back.</p>
            <div className="split__bars" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></div>
            <span className="tlink">{CTA.video}<Arrow size={15} /></span>
          </Link>
        </div>
      </section>

      {/* 5 — market map */}
      <section className="wrap sec" id="markets">
        <SectionHead eyebrow="Markets" title="Every market differs.|We’re in each one.">Pick a country to see what people watch and buy.</SectionHead>
        <MarketMap lang={lang} />
      </section>

      {/* 6 — tools */}
      <section className="wrap sec" id="tools">
        <SectionHead eyebrow="Tools" title="Our managers’ tools,|open to you.">Pay per job, or put them on a plan.</SectionHead>
        <ToolsShowcase lang={lang} />
      </section>

      {/* 7 — Video Editing Studio */}
      <section className="wrap sec" id="studio">
        <div className="slab studio2">
          <div className="studio2__copy">
            <p className="eyebrow">Video Editing Studio <RoadmapTag status="dev" /></p>
            <h2 className="h2">Raw footage in.<span className="it">Posts out.</span></h2>
            <p className="lede">Human editors for TikTok, Reels and YouTube. Drag to compare.</p>
            <ul className="studio2__prices">
              {STUDIO.products.map((p) => <li key={p.id}><span>{p.name}</span><b><Money usd={p.price} from /></b><small>{p.spec}</small></li>)}
              <li className="is-accent"><span>Bundle</span><b>{typeof STUDIO.bundles[0].percent === 'number' ? `${STUDIO.bundles[0].percent}% off` : 'TBD% off'}</b><small>{STUDIO.bundles[0].min}+ videos in one order</small></li>
            </ul>
            <div className="row">
              <Cta lang={lang} to="/video-editing/checkout" cta="home_order_video" size="lg">{CTA.video}</Cta>
              <TLink lang={lang} to="/video-editing" cta="home_studio_details">See samples and pricing</TLink>
            </div>
            <Trust row items={[
              { icon: 'lock', text: 'Secure card checkout' },
              { icon: 'refresh', text: `Revisions included (${STUDIO.freeRevisions})` },
              { icon: 'clock', text: STUDIO.products[0].delivery },
            ]} />
          </div>
          <BeforeAfter />
        </div>
      </section>

      {/* 8 — proof */}
      <section className="wrap sec" id="proof">
        <SectionHead eyebrow="Proof" title="Real campaigns.|Real results.">
          <span className="proof__stats"><b className="num">{PROOF.views}</b> views · <b className="num">{PROOF.engagement}</b> avg. engagement, {PROOF.reports} reports.</span>
        </SectionHead>
        <div className="grid-3">
          {HOME_CASES.map((c) => <CaseCard key={c.slug} c={c} lang={lang} />)}
        </div>
        <div className="row proof__cta">
          <Cta lang={lang} to="/creators" cta="proof_search_creators">{CTA.search}</Cta>
          <TLink lang={lang} to="/case-studies" cta="home_all_cases">See all case studies</TLink>
        </div>
      </section>

      {/* 8b — testimonials */}
      <section className="tq-sec" aria-label="What clients say">
        <Testimonials lang={lang} />
      </section>

      {/* 9 — Connect your AI */}
      <section className="wrap sec" id="ai">
        <div className="band band--accent ai">
          <div>
            <p className="eyebrow">Connect your AI <span className="tag tag--dark">New</span> <RoadmapTag status="live" /></p>
            <h2 className="h2">MegaEvolution<span className="it">in Claude or ChatGPT.</span></h2>
            <p className="ai__text">Add one connector, then search creators and check orders in chat.</p>
            <div className="row">
              <Cta lang={lang} to="/connect-ai" cta="home_connect_ai" variant="dark">Connect your AI</Cta>
              <code className="ai__url">{MCP_URL}</code>
            </div>
          </div>
          <ul className="ai__prompts" aria-label="Example prompts">
            {PROMPTS.map((p, i) => <li key={i} className={`ai__p ai__p--${i}`}><Icon name="sparkle" size={15} />{p}</li>)}
          </ul>
        </div>
      </section>

      {/* 11 — FAQ */}
      <section className="wrap sec" id="faq">
        <FaqCards lang={lang} items={HOME_FAQ} />
      </section>

      {/* 12 — start a campaign: the brief form */}
      <section className="wrap sec" id="brief">
        <BriefForm lang={lang} pool={CREATORS.map((c) => ({ handle: c.handle, name: c.name, tone: c.tone, market: c.market, category: c.category }))} />
        <ul className="bf__ok">{PROOF.approvals.map((a) => <li key={a}><Icon name="check" size={15} />{a}</li>)}</ul>
      </section>

      <StickyCta lang={lang} to="/creators" cta="search_creators" label={CTA.search} />
    </>
  )
}
