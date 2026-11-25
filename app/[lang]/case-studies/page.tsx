// Case studies listing on the canvas shell. Only the public figures in data/cases.ts are shown.
import '@/styles/pg-proof.css'
import { PROOF, CTA, CLIENT_LOGOS } from '@/data/site'
import { CASES } from '@/data/cases'
import { pageMeta, itemListLd } from '@/lib/seo'
import { JsonLd, Breadcrumbs, StickyCta } from '@/components/ui'
import { Canvas, CvHead, ArrowCta, CvCta } from '@/components/canvas'
import ProofCase from '@/components/proof/ProofCase'

type P = { params: Promise<{ lang: string }> }
const PATH = '/case-studies'
const TONES = ['navy', 'lime', 'deep'] as const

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

      <Canvas tone="navy" label="Case studies">
        <Breadcrumbs lang={lang} items={[{ name: 'Case studies', path: PATH }]} />
        <div className="cv-head pp-hero">
          <div>
            <p className="cv-k">Case studies</p>
            <h1>Real campaigns.<span className="it">Real sales.</span></h1>
          </div>
          <div className="cv-side">
            <h2>What happened<span className="it">when brands tried it.</span></h2>
            <p>What the client wanted, what they got, and what they said about it. Where a client asked us not to share something, we left it out.</p>
            <div className="pp-side__btns">
              <ArrowCta lang={lang} to="/about-agency#inquiry" cta="cases_hero_explore">{CTA.agency}</ArrowCta>
              <ArrowCta lang={lang} to="/creators" cta="cases_to_search" ghost>{CTA.search}</ArrowCta>
            </div>
          </div>
        </div>
        <dl className="pp-stats">
          <div><dd className="num">{PROOF.creators}</dd><dt>creators worked with</dt></div>
          <div><dd className="num">{PROOF.views}</dd><dt>views across our campaigns</dt></div>
          <div><dd className="num">{PROOF.engagement}</dd><dt>average engagement on paid posts, from {PROOF.reports} reports</dt></div>
        </dl>
      </Canvas>

      <Canvas tight label="Clients">
        <p className="pp-logos">{CLIENT_LOGOS.map((l) => <b key={l} title={`${l} logo — TODO: real logo file`}>{l}</b>)}<span>+ Bibigo, Rejuran, Round Lab and more</span></p>
      </Canvas>

      <Canvas tone="navy" id="work" label="Every case">
        <CvHead eyebrow={`${CASES.length} campaigns`} title="One format|for every case.">What the brand wanted, where it ran, and what it delivered. Open any case for the full story.</CvHead>
        <div className="pp-cases" style={{ ['--n' as string]: 2 }}>
          {CASES.map((c, i) => <ProofCase key={c.slug} c={c} lang={lang} tone={TONES[i % TONES.length]} />)}
        </div>
        <CvCta lang={lang} to="/about-agency#inquiry" cta="cases_after_grid" label={CTA.agency} note="No brief needed. Tell us your markets and goals." />
      </Canvas>

      <Canvas label="Your campaign">
        <CvHead eyebrow={`Case 0${CASES.length + 1}`} title="Your brand|could be next.">Tell us the product and the markets. A campaign manager comes back with creators, prices and a plan within one business day.</CvHead>
        <CvCta lang={lang} to="/about-agency#inquiry" cta="cases_explore_options" label={CTA.agency} note="Or search creators yourself, for free." dark />
      </Canvas>

      <StickyCta lang={lang} to="/about-agency#inquiry" cta="agency_inquiry" label={CTA.agency} />
    </>
  )
}
