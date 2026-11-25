// Creator search: filters + list. Job: find and shortlist creators.
import '@/styles/creators.css'
import '@/styles/pg-app.css'
import { CREATORS } from '@/data/creators'
import { MARKETS } from '@/data/markets'
import { CATEGORIES } from '@/data/categories'
import { PROOF } from '@/data/site'
import { pageMeta, itemListLd } from '@/lib/seo'
import { Breadcrumbs, JsonLd, RoadmapTag, StickyCta } from '@/components/ui'
import { Canvas, CvHead, CvCta } from '@/components/canvas'
import FaqCards from '@/components/home/FaqCards'
import CreatorExplorer from '@/components/CreatorExplorer'
import { slim, CountryLinks } from '@/components/creators/HubParts'
import { HOME_FAQ } from '@/data/faq'

type P = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: P) {
  const { lang } = await params
  return pageMeta({
    lang, path: '/creators',
    title: 'Find Influencers by Country, Category & Platform · Creator Search',
    description: `Search ${CREATORS.length} TikTok, Instagram and YouTube creators across ${MARKETS.length} markets. Filter by country, category, followers, engagement and language, and see every creator’s starting rate.`,
  })
}

export default async function Creators({ params }: P) {
  const { lang } = await params
  const sorted = [...CREATORS].sort((a, b) => b.followers - a.followers)
  return (
    <>
      <JsonLd data={itemListLd(sorted.slice(0, 20).map((c) => ({ name: `@${c.handle}`, url: `/@${c.handle}` })))} />
      <Canvas tone="navy" className="cv--hero pa-hero">
        <Breadcrumbs lang={lang} items={[{ name: 'Creators', path: '/creators' }]} />
        <CvHead as="h1" eyebrow="Creator search" title="Find creators|with rates up front.">
          {CREATORS.length} sample creators in {MARKETS.length} markets on TikTok, Instagram and YouTube. Filter, open a profile, save to a list or order a package. <RoadmapTag status="dev" />
        </CvHead>
      </Canvas>

      <Canvas label="Creators" className="pa-explore">
        <CreatorExplorer lang={lang} creators={slim(sorted) as any} pageSize={24} mode="full" />
      </Canvas>

      <Canvas tone="ice" label="Browse creators">
        <CvHead eyebrow="Browse" title="By country.|Or by category.">Every market and category has its own page with local creators and rates.</CvHead>
        <div className="cr-browse">
          <div>
            <h3 className="cr-browse__k">Countries</h3>
            <CountryLinks lang={lang} />
          </div>
          <div>
            <h3 className="cr-browse__k">Popular categories</h3>
            <ul className="cr-links">
              {CATEGORIES.flatMap((c) => MARKETS.filter((m) => m.strong[0] === c.slug || m.strong[1] === c.slug).slice(0, 3).map((m) => (
                <li key={c.slug + m.id}><a href={lang === 'en' ? `/creators/${m.slug}/${c.slug}` : `/${lang}/creators/${m.slug}/${c.slug}`} data-cta="search_category_hub"><span>{c.label} creators in {m.short}</span></a></li>
              )))}
            </ul>
          </div>
        </div>
      </Canvas>

      <Canvas tone="navy" label="Shortlist for you">
        <CvHead eyebrow="Short on time?" title="Send us the product.|We’ll send back a shortlist.">A local manager casts, contracts and briefs the creators. {PROOF.creators} creators worked with so far.</CvHead>
        <CvCta lang={lang} to="/about-agency#inquiry" cta="search_to_agency" label="Explore your campaign options" note="No brief needed. A reply within one business day." />
      </Canvas>

      <Canvas label="Questions">
        <FaqCards lang={lang} items={HOME_FAQ.slice(0, 4)} title="Finding|creators." />
      </Canvas>
      <StickyCta lang={lang} to="/about-agency#inquiry" cta="request_campaign" label="Explore your campaign options" note="Want a shortlist made for you?" />
    </>
  )
}
