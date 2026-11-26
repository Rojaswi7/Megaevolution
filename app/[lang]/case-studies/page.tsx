// Case studies listing. Only the public figures in data/cases.ts are shown.
import '@/styles/cases2.css'
import { PROOF, CTA } from '@/data/site'
import { CASES } from '@/data/cases'
import { pageMeta, itemListLd } from '@/lib/seo'
import { Cta, TLink, JsonLd, Breadcrumbs, StickyCta } from '@/components/ui'
import { CasePhotoCard } from '@/components/CasePhotoCard'

type P = { params: Promise<{ lang: string }> }
const PATH = '/case-studies'

export async function generateMetadata({ params }: P) {
  const { lang } = await params
  return pageMeta({
    lang, path: PATH, title: 'Influencer Marketing Case Studies — JINRO, Rejuran and More',
    description: 'Real campaign results: 670 creators in 14 countries for JINRO, +1,502% TikTok Shop GMV for Rejuran in the Philippines, and 10× sales volume for a beauty company in one month.',
  })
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
          {CASES.map((c) => <CasePhotoCard key={c.slug} c={c} lang={lang} />)}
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
