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
import EditorFlow from '@/components/home/EditorFlow'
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
import CreatorExplorer, { HeroSearch } from '@/components/CreatorExplorer'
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

const AI_PROMPT = 'Find beauty creators in Vietnam with 5%+ engagement.'

// Sample campaign media for the hero wall. Names are made up; the media is placeholder stock photography.
const CAMPAIGN_WALL = [
  { img: 'c13', handle: 'Make-up kit', place: 'Beauty · Vietnam', platform: 'TikTok', followers: '1.2M', kind: 'Reel' },
  { img: 'c4', handle: 'Street food week', place: 'F & B · Thailand', platform: 'TikTok', followers: '2.1M', kind: 'Reel' },
  { img: 'c7', handle: 'Mall haul', place: 'Fashion · Indonesia', platform: 'TikTok', followers: '1.6M', kind: 'Reel' },
  { img: 'c8', handle: 'Earbuds review', place: 'Tech · US', platform: 'YouTube', followers: '720K', kind: 'Video' },
  { img: 'c5', handle: 'Pizza drop', place: 'F & B · Philippines', platform: 'TikTok', followers: '930K', kind: 'LIVE' },
  { img: 'c6', handle: 'Fall lookbook', place: 'Fashion · Korea', platform: 'Instagram', followers: '410K', kind: 'Post' },
  { img: 'c9', handle: 'Phone camera test', place: 'Tech · Japan', platform: 'YouTube', followers: '1.1M', kind: 'Short' },
  { img: 'c12', handle: 'Summer edit', place: 'Fashion · Mexico', platform: 'Instagram', followers: '460K', kind: 'Post' },
  { img: 'c14', handle: 'Healthy lunch', place: 'F & B · Vietnam', platform: 'TikTok', followers: '780K', kind: 'Reel' },
  { img: 'c11', handle: 'Desk setup', place: 'Lifestyle · Europe', platform: 'YouTube', followers: '300K', kind: 'Video' },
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
  const wall = CAMPAIGN_WALL.map((w, i) => ({ ...w, name: w.handle, caption: '', tone: i % 8, from: '', photo: `/sample/${w.img}.jpg` }))

  // sample rows for the chat example: beauty creators in Vietnam from the sample catalogue
  const aiRows = creatorsIn(undefined, 'beauty').filter((c) => c.market === 'vn' && c.er >= 5).slice(0, 3)

  return (
    <>
      <JsonLd data={[orgLd(), websiteLd()]} />

      {/* 1 — hero: headline and search on the left, an ordered wall of creator posts on the right */}
      <section className="hero3 on-dark">
        <div className="wrap hero3__grid">
          <div className="hero3__copy">
            <p className="eyebrow">Creator marketing · 11 markets</p>
            <h1 className="h1">Find creators<br />your customers <span className="it it--inline">watch.</span></h1>
            <p className="lede">Local creators. Rates up front.</p>
            <HeroSearch lang={lang} />
            <p className="hero3__alt">
              <span>Done for you: <TLink lang={lang} to="/about-agency" cta="hero_to_agency">Agency</TLink></span>
              <span>Just the edit: <TLink lang={lang} to="/video-editing" cta="hero_to_video">Video Editing</TLink></span>
            </p>
          </div>
          <ReelWall items={wall} />
        </div>
        <div className="wrap logos hero3__logos" aria-label="Brands we have worked with">
          <p className="eyebrow eyebrow--plain">Brands we’ve worked with</p>
          <ul>
            {CLIENT_LOGOS.map((l) => <li key={l} title={`${l} logo — TODO: real logo file`}>{l}</li>)}
          </ul>
        </div>
      </section>

      {/* 4 — how can we help */}
      <section className="wrap sec" id="help">
        <SectionHead eyebrow="How can we help?" title="Three ways in.|Pick one." />
        <div className="split">
          <Link className="split__card" href={href(lang, '/creators')} data-cta="splitter_find_creators" prefetch={false}>
            <span className="split__k">Do it yourself</span>
            <h3 className="h2">Find creators yourself</h3>
            <p><Icon name="search" size={16} />Search. Compare. Book.</p>
            <ul className="split__mini" aria-hidden="true">{FEATURED.slice(0, 4).map((c) => <li key={c.handle}><Avatar c={c} size={34} /></li>)}<li className="split__n">+{PROOF.creators.replace('+', '')}</li></ul>
            <span className="tlink">{CTA.search}<Arrow size={15} /></span>
          </Link>
          <Link className="split__card split__card--dark" href={href(lang, '/about-agency')} data-cta="splitter_agency" prefetch={false}>
            <span className="split__k">Done for you</span>
            <h3 className="h2">Let our team run it</h3>
            <p><Icon name="users" size={16} />One manager. Every market.</p>
            <ul className="split__flags" aria-hidden="true">{['kr', 'jp', 'vn', 'ph', 'th', 'id', 'us', 'mx', 'br'].map((m) => <li key={m}><Flag market={m} /></li>)}</ul>
            <span className="tlink">{CTA.agency}<Arrow size={15} /></span>
          </Link>
          <Link className="split__card split__card--accent" href={href(lang, '/video-editing')} data-cta="splitter_video" prefetch={false}>
            <span className="split__k">Just the edit</span>
            <h3 className="h2">Get videos edited</h3>
            <p><Icon name="film" size={16} />Raw footage in. Posts out.</p>
            <div className="hm-rawed" aria-hidden="true">
              <span className="hm-rawed__raw"><img src="/sample/c6.jpg" alt="" loading="lazy" decoding="async" /><i>Raw</i></span>
              <Arrow size={16} />
              <span className="hm-rawed__ed"><img src="/sample/c6.jpg" alt="" loading="lazy" decoding="async" /><b>Made in 10 minutes</b><i>Edited</i></span>
            </div>
            <span className="tlink">{CTA.video}<Arrow size={15} /></span>
          </Link>
        </div>
      </section>

      {/* 4b — creators on the platform */}
      <section className="wrap sec--tight home-results" aria-labelledby="h-results">
        <CreatorStrip lang={lang} creators={slice.slice(0, 12) as typeof CREATORS} total={CREATORS.length} />
      </section>

      {/* 5 — market map */}
      <section className="wrap sec" id="markets">
        <SectionHead eyebrow="Markets" title="Every market differs.|We’re in each one.">One contact. Many countries.</SectionHead>
        <MarketMap lang={lang} />
      </section>

      {/* 6 — tools */}
      <section className="wrap sec" id="tools">
        <SectionHead eyebrow="Tools" title="Our managers’ tools,|open to you."><TLink lang={lang} to="/tools" cta="home_all_tools">See all tools</TLink></SectionHead>
        <ToolsShowcase lang={lang} />
      </section>

      {/* 8 — proof */}
      <section className="wrap sec" id="proof">
        <SectionHead eyebrow="Proof" title="Real campaigns.|Real results.">
          <span className="proof__stats"><b className="num">{PROOF.views}</b> views · <b className="num">{PROOF.engagement}</b> avg. engagement, {PROOF.reports} reports.</span>
        </SectionHead>
        <div className="hm-cases">
          {HOME_CASES.map((c) => <CaseCard key={c.slug} c={c} lang={lang} />)}
        </div>
        <div className="row hm-cases__cta">
          <Cta lang={lang} to="/case-studies" cta="home_all_cases" variant="dark">See all case studies</Cta>
        </div>
      </section>

      {/* 12 — start a campaign: the brief form */}
      <section className="wrap sec" id="brief">
        <BriefForm lang={lang} />
      </section>

      <StickyCta lang={lang} to="/creators" cta="search_creators" label={CTA.search} />
    </>
  )
}
