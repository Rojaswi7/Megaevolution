// Agency landing page, also the Google Ads landing page. Follows the reviewed Pattern A v2 page
// on the canvas shell: navy hero with the rotating market → client logos → cases and client
// quotes → creator videos → usual way vs us → how we work (split) → markets → inquiry → FAQ.
// Every canvas closes with the same CTA.
import Link from 'next/link'
import '@/styles/agency.css'
import '@/styles/cases.css'
import '@/styles/agency2.css'
import { href, PROOF, CTA, CLIENT_LOGOS } from '@/data/site'
import { MARKETS, REGIONS } from '@/data/markets'
import { HOME_CASES } from '@/data/cases'
import { AGENCY_FAQ } from '@/data/faq'
import { pageMeta, serviceLd, offerLd } from '@/lib/seo'
import { JsonLd, Breadcrumbs, StickyCta } from '@/components/ui'
import { Canvas, CanvasSplit, CvHead, ArrowCta, CvCta } from '@/components/canvas'
import { Icon, Flag, Arrow } from '@/components/Icon'
import { CaseTile } from '@/components/CaseTile'
import MarketMap from '@/components/MarketMap'
import InquirySection from '@/components/agency/InquirySection'
import RotatingMarket from '@/components/agency/RotatingMarket'
import CreatorShorts from '@/components/agency/CreatorShorts'
import Testimonials from '@/components/home/Testimonials'
import FaqCards from '@/components/home/FaqCards'

type P = { params: Promise<{ lang: string }> }
const PATH = '/about-agency'
const DESC = 'A full-service influencer marketing agency for Korea, Japan, Southeast Asia and the Americas. One dedicated account manager, a local manager in every market. No brief needed to start.'

export async function generateMetadata({ params }: P) {
  const { lang } = await params
  return pageMeta({ lang, path: PATH, title: 'Influencer Marketing Agency — Local Managers in Every Market', description: DESC })
}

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

  return (
    <>
      <JsonLd data={serviceLd({
        name: 'MegaEvolution influencer marketing agency', description: DESC, path: href(lang, PATH),
        areaServed: [...MARKETS.map((m) => m.name), ...REGIONS.map((r) => r.name)],
        offers: [offerLd(null, 'USD', href(lang, `${PATH}#inquiry`))],
      })} />

      {/* hero */}
      <Canvas tone="navy" className="cv--hero ag2-hero" label="Agency">
        <Breadcrumbs lang={lang} items={[{ name: 'Agency', path: PATH }]} />
        <div className="ag2-hero__top">
          <div className="ag2-hero__h">
            <p className="cv-k">Overseas influencer campaigns, run for you</p>
            <h1>Launching campaigns in <RotatingMarket names={names} suffix="?" /></h1>
          </div>
          <div className="cv-side">
            <h2>One dedicated account manager.<span className="it">A local manager in every market.</span></h2>
            <p>Campaigns built around your KPIs and adapted to each market.</p>
            <div className="cv-side__btns">
              <ArrowCta lang={lang} to={to} cta="agency_hero" size="lg">{CTA.agency}</ArrowCta>
              <ArrowCta lang={lang} to="/case-studies" cta="agency_hero_cases" ghost>See case studies</ArrowCta>
            </div>
          </div>
        </div>

        <div className="ag2-collage">
          <div className="ag2-mk">
            <p className="cv-k">Markets we run</p>
            <p className="ag2-mk__n"><b>{MARKETS.length}</b> markets</p>
            <ul>
              {MARKETS.map((m) => <li key={m.id}><Link href={href(lang, `/markets/${m.slug}`)} data-cta="agency_hero_market" prefetch={false}><Flag market={m.id} />{m.id === 'us' ? 'United States' : m.short}</Link></li>)}
            </ul>
            <Link className="tlink" href={href(lang, '/markets')} data-cta="agency_hero_all_markets" prefetch={false}>See all markets<Arrow size={15} /></Link>
          </div>
          <div className="ag2-ph ag2-ph--a tone-7" role="img" aria-label="Creator photo, TODO: real photo"><small>TODO: real photo</small></div>
          <div className="ag2-ph ag2-ph--b tone-2" role="img" aria-label="Creator photo, TODO: real photo"><small>TODO: real photo</small></div>
          <div className="ag2-ph ag2-ph--tall tone-3" role="img" aria-label="JINRO creator post, TODO: real photo">
            <span className="ag2-ph__chip"><i />JINRO · 670 creators, 14 countries</span>
            <small>TODO: real photo</small>
          </div>
        </div>
      </Canvas>

      {/* client logos */}
      <Canvas tight label="Brands we have worked with">
        <p className="ag2-logos">
          {CLIENT_LOGOS.map((l) => <b key={l} title={`${l} logo, TODO: real logo file`}>{l}</b>)}
          <span>+ Bibigo, Rejuran, Round Lab and more</span>
        </p>
      </Canvas>

      {/* results and client quotes */}
      <Canvas tone="navy" id="results" label="Case studies">
        <CvHead eyebrow="Case studies" title="Real campaigns.|Real sales.">The same format for every case: what the brand wanted, where it ran, and what it delivered.</CvHead>
        <div className="cs-grid ag2-cases">{HOME_CASES.map((c, i) => <CaseTile key={c.slug} c={c} lang={lang} tone={(['dark', 'accent', 'dark'] as const)[i % 3]} />)}</div>
        <div className="ag2-quotes"><Testimonials lang={lang} /></div>
        <CvCta lang={lang} to={to} cta="agency_after_cases" label={CTA.agency} note="No brief needed. Tell us your markets and goals." />
      </Canvas>

      {/* creator videos */}
      <Canvas id="shorts" label="Creator content">
        <CvHead eyebrow="Creator content" title="Local creators,|for local audiences.">Real short-form posts from creators we work with, in their own language and style.</CvHead>
        <CreatorShorts />
      </Canvas>

      {/* usual way vs us */}
      <Canvas id="why" label="Why MegaEvolution">
        <CvHead eyebrow="Why MegaEvolution" title="One manager.|Every market." />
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
        <CvCta lang={lang} to={to} cta="agency_after_why" label={CTA.agency} dark note="A reply within 24 hours, from the manager who would run your campaign." />
      </Canvas>

      {/* how we work */}
      <CanvasSplit id="how">
        <Canvas tone="navy" label="How we work" className="ag2-how-l">
          <CvHead eyebrow="How we work" title="Built around your goals.|Adapted to each market." />
          <p className="ag2-how__lede">No fixed package. We shape the plan around your KPIs and what works in each country.</p>
          <ol className="ag2-shape">
            {SHAPE.map((s, i) => <li key={s.t}><span className="num">0{i + 1}</span><div><b>{s.t}</b><small>{s.d}</small></div></li>)}
          </ol>
        </Canvas>
        <Canvas label="How we run a campaign" className="ag2-how-r">
          <p className="cv-k">How we run a campaign</p>
          <ol className="ag2-run">
            {RUN.map((s, i) => <li key={s.t}><span className="num">0{i + 1}</span><div><b>{s.t}</b><p>{s.d}</p></div></li>)}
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
      <div className="ag2-mid"><CvCta lang={lang} to={to} cta="agency_after_how" label={CTA.agency} dark center note="We’ll suggest a format and creators for your goal." /></div>

      {/* markets */}
      <Canvas id="markets" label="Markets">
        <CvHead eyebrow="Markets" title="Every market,|run the same way.">A local manager in each market who knows its creators and platforms. For the Middle East and the rest of Latin America, ask us.</CvHead>
        <MarketMap lang={lang} initial="vn" />
        <CvCta lang={lang} to={to} cta="agency_after_markets" label={CTA.agency} dark note="Not sure which market to start with? We’ll help you choose." />
      </Canvas>

      {/* inquiry */}
      <Canvas tone="navy" id="inquiry" label="Explore your campaign options">
        <div className="ag2-inq">
          <div className="ag2-inq__copy">
            <CvHead eyebrow="Explore your campaign options" title="Let’s make something|happen." />
            <p className="ag2-inq__lede">No brief needed. A quick note on your markets or goals is enough to start.</p>
            <div>
              <p className="cv-k">What you get</p>
              <ul className="ticks">
                <li><Icon name="check" size={16} />Suggested markets, creators and campaign format for your goal</li>
                <li><Icon name="check" size={16} />A rough budget range and timeline</li>
              </ul>
            </div>
            <div>
              <p className="cv-k">What happens next</p>
              <ol className="ag2-next">{NEXT.map((n, i) => <li key={n.t}><span>{i + 1}</span><div><b>{n.t}</b><small>{n.d}</small></div></li>)}</ol>
            </div>
          </div>
          <div className="ag2-inq__form"><InquirySection source="agency" /></div>
        </div>
      </Canvas>

      {/* FAQ */}
      <Canvas id="faq" label="FAQ">
        <FaqCards lang={lang} items={AGENCY_FAQ} title="Questions brands|ask first." />
      </Canvas>

      <StickyCta lang={lang} to={to} cta="agency_inquiry" label={CTA.agency} />
    </>
  )
}
