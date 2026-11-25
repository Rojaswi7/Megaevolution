// Programmatic SEO hub: /creators/[country] — ranks for "[country] influencers / creators".
import { notFound } from 'next/navigation'
import '@/styles/creators.css'
import '@/styles/pg-app.css'
import { LOCALES } from '@/data/site'
import { MARKETS, marketBySlug } from '@/data/markets'
import { creatorsIn } from '@/data/creators'
import { pageMeta, itemListLd } from '@/lib/seo'
import { hubTitle, hubDescription, hubIntro, hubFaq } from '@/lib/hubCopy'
import { Breadcrumbs, JsonLd, StickyCta, TLink } from '@/components/ui'
import { Canvas, CvHead, CvCta } from '@/components/canvas'
import { Flag } from '@/components/Icon'
import CreatorExplorer from '@/components/CreatorExplorer'
import FaqCards from '@/components/home/FaqCards'
import { slim, MarketFacts, CategoryLinks, CountryLinks } from '@/components/creators/HubParts'

type P = { params: Promise<{ lang: string; country: string }> }
export const dynamicParams = false
export function generateStaticParams() {
  return LOCALES.flatMap((lang) => MARKETS.map((m) => ({ lang, country: m.slug })))
}

export async function generateMetadata({ params }: P) {
  const { lang, country } = await params
  const m = marketBySlug[country]
  if (!m) return {}
  const list = creatorsIn(m.id)
  return pageMeta({ lang, path: `/creators/${m.slug}`, title: hubTitle(m), description: hubDescription(m, list) })
}

export default async function CountryHub({ params }: P) {
  const { lang, country } = await params
  const m = marketBySlug[country]
  if (!m) notFound()
  const list = creatorsIn(m.id)
  const intro = hubIntro(m, list)
  return (
    <>
      <JsonLd data={itemListLd(list.slice(0, 20).map((c) => ({ name: `@${c.handle}`, url: `/@${c.handle}` })))} />
      <Canvas tone="navy" className="cv--hero pa-hero">
        <Breadcrumbs lang={lang} items={[{ name: 'Creators', path: '/creators' }, { name: m.name, path: `/creators/${m.slug}` }]} />
        <div className="cv-head">
          <div>
            <p className="cv-k pa-k"><Flag market={m.id} />Creators in {m.name}</p>
            <h1>{m.adjective} influencers<span className="it">you can book with rates up front.</span></h1>
          </div>
          <div className="cv-head__note pa-intro">{intro.map((p, i) => <p key={i}>{p}</p>)}</div>
        </div>
      </Canvas>

      <Canvas label={`Top creators in ${m.name}`} className="pa-explore">
        <h2 className="sr">Top creators in {m.name}</h2>
        <CreatorExplorer lang={lang} creators={slim(list) as any} pageSize={20} mode="full" lock={['country']} initial={{ country: m.slug }} />
      </Canvas>

      <Canvas tone="ice" label={`The ${m.short} market`}>
        <CvHead eyebrow={`The ${m.short} market`} title="Where people watch.|And where they shop.">
          <TLink lang={lang} to={`/markets/${m.slug}`} cta="hub_market_page">Influencer marketing in {m.name}</TLink>
        </CvHead>
        <MarketFacts m={m} lang={lang} />
      </Canvas>

      <Canvas label="Browse">
        <CvHead eyebrow="Browse" title={`${m.adjective} creators|by category.`}>Or try a nearby market.</CvHead>
        <div className="pa-browse">
          <CategoryLinks m={m} lang={lang} />
          <div><h3 className="cr-browse__k">Nearby markets</h3><CountryLinks lang={lang} only={m.near} /></div>
        </div>
      </Canvas>

      <Canvas tone="navy" label="Agency">
        <CvHead eyebrow="Agency" title="Rather hand it over?|Our local manager runs it.">{`Our ${m.short} manager casts, contracts and briefs the creators, then reports on every post.`}</CvHead>
        <CvCta lang={lang} to={`/about-agency?market=${m.slug}#inquiry`} cta="hub_to_agency" label="Explore your campaign options" note="No brief needed. A reply within one business day." />
      </Canvas>

      <Canvas label="Questions">
        <FaqCards lang={lang} items={hubFaq(m, list)} title={`Hiring creators|in ${m.name}.`} />
      </Canvas>
      <StickyCta lang={lang} to={`/about-agency?market=${m.slug}#inquiry`} cta="talk_to_manager" label={`Talk to our ${m.short} manager`} />
    </>
  )
}
