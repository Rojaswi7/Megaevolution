// Markets index on the canvas shell: navy hero with the numbers, the map, every market compared,
// and a closing canvas for the regions we cover on request. Taiwan is intentionally not listed.
import '@/styles/agency.css'
import '@/styles/markets-hub.css'
import '@/styles/pg-proof.css'
import { CTA } from '@/data/site'
import { MARKETS, REGIONS } from '@/data/markets'
import { pageMeta, itemListLd } from '@/lib/seo'
import { JsonLd, Breadcrumbs, StickyCta } from '@/components/ui'
import { Canvas, CvHead, ArrowCta, CvCta } from '@/components/canvas'
import MarketMap from '@/components/MarketMap'
import MarketCompare from '@/components/markets/MarketCompare'

type P = { params: Promise<{ lang: string }> }
const PATH = '/markets'

export async function generateMetadata({ params }: P) {
  const { lang } = await params
  return pageMeta({
    lang, path: PATH, title: 'Influencer Marketing by Country — Platforms, Shopping Apps and Local Managers',
    description: 'What people watch and where they shop in Korea, Japan, China, Vietnam, Thailand, Indonesia, the Philippines, the US, Mexico, Brazil and Europe, with a local campaign manager in each.',
  })
}

export default async function Markets({ params }: P) {
  const { lang } = await params
  const languages = new Set(MARKETS.flatMap((m) => m.langs)).size
  const apps = new Set(MARKETS.flatMap((m) => m.shops)).size
  const regions = REGIONS.map((r) => (r.name === 'Latin America' ? 'the rest of Latin America' : `the ${r.name}`)).join(' and ')
  return (
    <>
      <JsonLd data={itemListLd(MARKETS.map((m) => ({ name: `Influencer marketing in ${m.name}`, url: `${PATH}/${m.slug}` })))} />

      <Canvas tone="navy" label="Markets">
        <Breadcrumbs lang={lang} items={[{ name: 'Markets', path: PATH }]} />
        <div className="cv-head pp-hero">
          <div>
            <p className="cv-k">Markets</p>
            <h1>Every market works differently.<span className="it">Here’s how each one does.</span></h1>
          </div>
          <div className="cv-side">
            <h2>{MARKETS.length} markets.<span className="it">A local manager in each.</span></h2>
            <p>The apps people watch, the places they shop and the seasons that matter change from country to country.</p>
            <div className="pp-side__btns">
              <ArrowCta lang={lang} to="/creators" cta="markets_hero_search">{CTA.search}</ArrowCta>
              <ArrowCta lang={lang} to="/about-agency#inquiry" cta="markets_hero_agency" ghost>{CTA.agency}</ArrowCta>
            </div>
          </div>
        </div>
        <dl className="pp-stats">
          <div><dd className="num">{MARKETS.length}</dd><dt>markets with a local manager</dt></div>
          <div><dd className="num">{languages}</dd><dt>languages briefed natively</dt></div>
          <div><dd className="num">{apps}</dd><dt>shopping apps covered</dt></div>
        </dl>
      </Canvas>

      <Canvas id="map" className="mh-map" label="Market map">
        <CvHead eyebrow="Map" title="Every market,|run the same way.">Pick a country to see what people watch, where they shop and who runs your campaign locally.</CvHead>
        <MarketMap lang={lang} />
        <CvCta lang={lang} to="/about-agency#inquiry" cta="markets_map_cta" label={CTA.agency} note="Not sure which market to start with? We’ll help you choose." dark />
      </Canvas>

      <Canvas id="compare" label="Compare markets">
        <CvHead eyebrow="Compare markets" title="Side by side.|Pick where to start.">Filter by region or by the category you sell. Every row opens that market’s full page.</CvHead>
        <MarketCompare lang={lang} />
      </Canvas>

      <Canvas tone="navy" label="Other regions">
        <CvHead eyebrow="Other regions" title="Not on the list?|Ask us.">We also run campaigns in {regions} on request, through our agency team.</CvHead>
        <CvCta lang={lang} to="/about-agency#inquiry" cta="markets_other_region" label={CTA.agency} note="A reply within one business day, from the manager who would run it." />
      </Canvas>

      <StickyCta lang={lang} to="/creators" cta="search_creators" label={CTA.search} />
    </>
  )
}
