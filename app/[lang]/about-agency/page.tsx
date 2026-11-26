// Agency landing page, also the Google Ads landing page. Content follows the approved Pattern A v2
// page; layout and styles follow the site design system (styles/system.css).
import '@/styles/cases2.css'
import '@/styles/agency3.css'
import { href, PROOF, CTA } from '@/data/site'
import { MARKETS, REGIONS } from '@/data/markets'
import { HOME_CASES } from '@/data/cases'
import { AGENCY_FAQ } from '@/data/faq'
import { pageMeta, serviceLd, offerLd } from '@/lib/seo'
import { Cta, TLink, JsonLd, Breadcrumbs, StickyCta } from '@/components/ui'
import { Icon, Flag } from '@/components/Icon'
import { CasePhotoCard } from '@/components/CasePhotoCard'
import MarketMap from '@/components/MarketMap'
import InquirySection from '@/components/agency/InquirySection'
import RotatingMarket from '@/components/agency/RotatingMarket'
import Testimonials from '@/components/home/Testimonials'
import FaqCards from '@/components/home/FaqCards'

type P = { params: Promise<{ lang: string }> }
const PATH = '/about-agency'
const DESC = 'A full-service influencer marketing agency for Korea, Japan, Southeast Asia and the Americas. One dedicated account manager, a local manager in every market. No brief needed to start.'

export async function generateMetadata({ params }: P) {
  const { lang } = await params
  return pageMeta({ lang, path: PATH, title: 'Influencer Marketing Agency — Local Managers in Every Market', description: DESC })
}

const LOGOS = [['l-samsung', 'Samsung', 26], ['l-lghh', 'LG H&H', 18], ['l-oliveyoung', 'Olive Young', 14], ['l-cj', 'CJ', 20], ['l-hitejinro', 'Hite Jinro', 17], ['l-sony', 'Sony', 15]] as const
const SHORTS = [['p3', 'vn', '50% 15%'], ['p5', 'th', '50% 18%'], ['p0', 'ph', '50% 30%'], ['p1', 'id', '50% 22%'], ['p4', 'kr', '50% 30%'], ['p2', 'jp', '45% 45%']] as const
const USUAL = ['A different agency in every country', 'Quality that changes from market to market', 'Briefs lost in translation', 'Creators you can’t vet yourself', 'Reports that don’t line up']
const WITH_US = ['One dedicated account manager, plus a local manager in each market', 'The same process and checks in every market', 'Native managers brief creators in their own language', 'Every creator hand-picked and checked by a local manager', 'One report across all markets']
const SHAPE = [
  { t: 'Strategy', d: 'Built on your KPI: awareness, traffic or sales' },
  { t: 'Campaign format', d: 'Seeding, paid posts, TikTok LIVE or on-site events, per market' },
  { t: 'Creator selection', d: '60%+ of each creator’s audience in your target country' },
]
const RUN = [
  { t: 'Plan and cast', d: 'Goals, markets and budget agreed. Creators shortlisted per market.' },
  { t: 'Run', d: 'Briefs in each creator’s language. You approve every draft before it goes live.' },
  { t: 'Report', d: 'One report across all markets: views, engagement and sales.' },
]
const NEXT = [
  { t: 'Within 24 hours', d: 'Your account manager replies' },
  { t: 'Short call', d: 'We go over goals, markets and timing' },
  { t: 'Your plan', d: 'Creator shortlist and proposal for each market' },
]

export default async function AboutAgency({ params }: P) {
  const { lang } = await params
  const to = `${PATH}#inquiry`
  const names = MARKETS.map((m) => (m.id === 'us' ? 'the US' : m.short))
  const byId = Object.fromEntries(MARKETS.map((m) => [m.id, m]))

  return (
    <>
      <JsonLd data={serviceLd({
        name: 'MegaEvolution influencer marketing agency', description: DESC, path: href(lang, PATH),
        areaServed: [...MARKETS.map((m) => m.name), ...REGIONS.map((r) => r.name)],
        offers: [offerLd(null, 'USD', href(lang, to))],
      })} />

      <div className="wrap">
        <Breadcrumbs lang={lang} items={[{ name: 'Agency', path: PATH }]} />

        {/* header */}
        <header className="ag3-hero">
          <div className="ag3-hero__copy">
            <p className="eyebrow">Overseas influencer campaigns, run for you</p>
            <h1 className="ag3-hero__h">Launching campaigns in <RotatingMarket names={names} suffix="?" /></h1>
            <p className="ag3-usp">One dedicated account manager.<span className="it">A local manager in every market.</span></p>
            <p className="lede">Campaigns built around your KPIs and adapted to each market.</p>
            <div className="ag3-hero__cta">
              <Cta lang={lang} to={to} cta="agency_hero">{CTA.agency}</Cta>
              <TLink lang={lang} to="/case-studies" cta="agency_hero_cases">See case studies</TLink>
            </div>
          </div>
          <div className="ag3-stage" aria-hidden="true">
            <div className="ag3-stage__ph ag3-stage__ph--top"><img src="/agency-a/img/p5.jpg" alt="" style={{ objectPosition: '55% 18%' }} /></div>
            <div className="ag3-stage__ph ag3-stage__ph--side"><img src="/agency-a/img/p0.jpg" alt="" style={{ objectPosition: '50% 30%' }} /></div>
            <div className="ag3-stage__ph ag3-stage__ph--main"><img src="/agency-a/img/p1.jpg" alt="" style={{ objectPosition: '50% 25%' }} /><span className="ag3-stage__tag"><i />JINRO · 670 creators, 14 countries</span></div>
          </div>
        </header>

        <section className="ag3-logos" aria-label="Brands we have worked with">
          {LOGOS.map(([f, n, h]) => <img key={f} src={`/agency-a/img/${f}.png`} alt={n} style={{ height: h }} />)}
          <small>+ Bibigo, Rejuran, Round Lab and more</small>
        </section>
      </div>

      {/* case studies */}
      <section className="wrap sec" id="work" aria-labelledby="h-work">
        <div className="ag3-head">
          <div><p className="eyebrow">Case studies</p><h2 className="h2" id="h-work">Real campaigns. <span className="it">Real sales.</span></h2></div>
          <p>What the brand wanted, where it ran, and what it delivered.</p>
        </div>
        <div className="ag3-cases">{HOME_CASES.map((c) => <CasePhotoCard key={c.slug} c={c} lang={lang} as="h3" />)}</div>
      </section>

      <section className="wrap sec" aria-label="What clients say">
        <Testimonials lang={lang} />
        <p className="ag3-after"><Cta lang={lang} to={to} cta="agency_after_cases">{CTA.agency}</Cta>No brief needed. Tell us your markets and goals.</p>
      </section>

      {/* creator content */}
      <section className="wrap sec" id="shorts" aria-labelledby="h-shorts">
        <div className="ag3-head">
          <div><p className="eyebrow">Creator content</p><h2 className="h2" id="h-shorts">Local creators, <span className="it">for local audiences.</span></h2></div>
          <p>Short-form posts from creators we work with, in their own language and style. Sample slots for now.</p>
        </div>
        <ul className="ag3-shorts">
          {SHORTS.map(([img, mk, pos]) => (
            <li className="ag3-short" key={img}>
              <img src={`/agency-a/img/${img}.jpg`} alt="" loading="lazy" style={{ objectPosition: pos }} />
              <span className="ag3-short__play" aria-hidden="true"><Icon name="play" size={14} stroke={0} /></span>
              <span className="ag3-short__who"><Flag market={mk} />{byId[mk]?.short}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* usual way vs with us */}
      <section className="wrap sec" id="why" aria-labelledby="h-why">
        <div className="ag3-head">
          <div><p className="eyebrow">Why MegaEvolution</p><h2 className="h2" id="h-why">One manager. <span className="it">Every market.</span></h2></div>
          <p>A reply within 24 hours, from the manager who would run your campaign.</p>
        </div>
        <div className="ag3-vs">
          <div className="ag3-vs__col"><p className="ag3-vs__k">The usual way</p><ul>{USUAL.map((t) => <li key={t}><span><Icon name="close" size={11} stroke={2.4} /></span>{t}</li>)}</ul></div>
          <div className="ag3-vs__col ag3-vs__col--us"><p className="ag3-vs__k">With MegaEvolution</p><ul>{WITH_US.map((t) => <li key={t}><span><Icon name="check" size={11} stroke={2.6} /></span>{t}</li>)}</ul></div>
        </div>
      </section>

      {/* how we work */}
      <section className="wrap sec" id="about" aria-labelledby="h-how">
        <div className="ag3-head">
          <div><p className="eyebrow">How we work</p><h2 className="h2" id="h-how">Built around your goals. <span className="it">Adapted to each market.</span></h2></div>
          <p>No fixed package. We shape the plan around your KPIs and what works in each country.</p>
        </div>
        <div className="ag3-how">
          <div className="ag3-card">
            <p className="ag3-card__k">What we tailor</p>
            <ol className="ag3-list">{SHAPE.map((s, i) => <li key={s.t}><span className="ag3-list__n">{i + 1}</span><div><b>{s.t}</b><p>{s.d}</p></div></li>)}</ol>
          </div>
          <div className="ag3-card">
            <p className="ag3-card__k">How we run a campaign</p>
            <ol className="ag3-list">{RUN.map((s, i) => <li key={s.t}><span className="ag3-list__n">{i + 1}</span><div><b>{s.t}</b><p>{s.d}</p></div></li>)}</ol>
            <div className="ag3-facts">
              <div><b>{PROOF.creators}</b><span>creators worked with</span></div>
              <div><b>{PROOF.views}</b><span>views across our campaigns</span></div>
              <div><b>{PROOF.engagement}</b><span>avg. engagement, paid posts</span></div>
              <small>From {PROOF.reports} campaign reports · {PROOF.approvals.join(' · ')}</small>
            </div>
          </div>
        </div>
      </section>

      {/* markets */}
      <section className="wrap sec" id="markets" aria-labelledby="h-mk">
        <div className="ag3-head">
          <div><p className="eyebrow">Markets</p><h2 className="h2" id="h-mk">Every market, <span className="it">run the same way.</span></h2></div>
          <p>A local manager in each market who knows its creators and platforms.</p>
        </div>
        <MarketMap lang={lang} initial="vn" />
      </section>

      {/* contact */}
      <section className="wrap sec">
        <div className="ag3-contact" id="inquiry">
          <div className="ag3-contact__copy" id="contact">
            <p className="eyebrow">Explore your campaign options</p>
            <h2 className="h2">Let’s make something <span className="it">happen.</span></h2>
            <p>No brief needed. A quick note on your markets or goals is enough to start.</p>
            <p className="ag3-contact__k">What you get</p>
            <ul><li><span>Suggested markets, creators and campaign format for your goal</span></li><li><span>A rough budget range and timeline</span></li></ul>
            <p className="ag3-contact__k">What happens next</p>
            <ol>{NEXT.map((n) => <li key={n.t}><b>{n.t}</b><span>{n.d}</span></li>)}</ol>
          </div>
          <div className="ag3-contact__form"><InquirySection source="agency" /></div>
        </div>
      </section>

      <section className="wrap sec" id="faq">
        <FaqCards lang={lang} items={AGENCY_FAQ} title="Questions brands|ask first." />
      </section>

      <StickyCta lang={lang} to={to} cta="agency_inquiry" label={CTA.agency} />
    </>
  )
}
