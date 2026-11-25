// Case study detail on the canvas shell. Flexible format: any empty field (goal, achieved,
// feedback, markets) is left out.
import Link from 'next/link'
import { notFound } from 'next/navigation'
import '@/styles/pg-proof.css'
import { href, CTA, LOCALES } from '@/data/site'
import { CASES, caseBySlug } from '@/data/cases'
import { marketBySlug } from '@/data/markets'
import { pageMeta, articleLd } from '@/lib/seo'
import { fmtDate } from '@/lib/format'
import { JsonLd, Breadcrumbs, StickyCta } from '@/components/ui'
import { Canvas, CvHead, ArrowCta, CvCta } from '@/components/canvas'
import { Flag } from '@/components/Icon'
import ProofCase from '@/components/proof/ProofCase'

type P = { params: Promise<{ lang: string; slug: string }> }
export const dynamicParams = false
export function generateStaticParams() {
  return LOCALES.flatMap((lang) => CASES.map((c) => ({ lang, slug: c.slug })))
}

const describe = (slug: string) => { const c = caseBySlug[slug]; return `${c.summary} ${c.achieved}`.slice(0, 158) }
const TONES = ['navy', 'lime', 'deep'] as const

export async function generateMetadata({ params }: P) {
  const { lang, slug } = await params
  const c = caseBySlug[slug]
  if (!c) return {}
  return pageMeta({ lang, path: `/case-studies/${slug}`, title: `${c.title} — Case Study`, description: describe(slug), ogImage: `/og/case/${slug}.png`, type: 'article' })
}

export default async function CasePage({ params }: P) {
  const { lang, slug } = await params
  const c = caseBySlug[slug]
  if (!c) notFound()
  const path = `/case-studies/${slug}`
  const markets = c.markets.map((s) => marketBySlug[s]).filter(Boolean)
  const others = CASES.filter((x) => x.slug !== slug).slice(0, 3)
  const [head, tail] = c.title.includes(': ') ? c.title.split(': ') : [c.title, '']

  return (
    <>
      <JsonLd data={articleLd({ title: c.title, description: describe(slug), path: href(lang, path), date: c.date, image: `/og/case/${slug}.png` })} />

      <article>
        <Canvas tone="navy" label={c.title}>
          <Breadcrumbs lang={lang} items={[{ name: 'Case studies', path: '/case-studies' }, { name: c.client, path }]} />
          <div className="cv-head pp-hero">
            <div>
              <p className="cv-k">Case {c.no}{c.category ? ` · ${c.category}` : ''}{c.origin || c.target ? ` · ${[c.origin, c.target].filter(Boolean).join(' → ')}` : ''}</p>
              <h1>{head}{tail ? <span className="it">{tail}</span> : null}</h1>
            </div>
            <div className="cv-side">
              <p>{c.summary}</p>
              <div className="pp-side__btns">
                <ArrowCta lang={lang} to="/about-agency#inquiry" cta="case_hero_explore">{CTA.agency}</ArrowCta>
                <ArrowCta lang={lang} to="/case-studies" cta="case_all_cases" ghost>All case studies</ArrowCta>
              </div>
            </div>
          </div>
          {c.stats.length ? (
            <dl className="pp-stats" style={{ ['--n' as string]: Math.min(c.stats.length, 4) }}>
              {c.stats.slice(0, 4).map((s) => <div key={s.label}><dd className="num">{s.value}</dd><dt>{s.label}</dt></div>)}
            </dl>
          ) : null}
        </Canvas>

        <Canvas label="The story">
          <CvHead eyebrow="The story" title="What they wanted.|What happened." />
          <div className="pp-story">
            {c.goal ? <div><h2>Client goal</h2><p>{c.goal}</p></div> : null}
            {c.achieved ? <div className="is-navy"><h2>What they achieved</h2><p>{c.achieved}</p></div> : null}
            {c.feedback ? (
              <div className="is-lime"><h2>Their feedback</h2><blockquote><q>{c.feedback}</q></blockquote>{c.feedbackBy ? <cite>{c.feedbackBy}, {c.client}</cite> : null}</div>
            ) : (
              <div className="is-lime"><h2>Want the same?</h2><p>Tell us the product and the markets. A campaign manager replies within one business day.</p><ArrowCta lang={lang} to="/about-agency#inquiry" cta="case_story_explore_options" dark size="sm">{CTA.agency}</ArrowCta></div>
            )}
          </div>
          <dl className="pp-facts">
            <div><dt>Client</dt><dd>{c.client}</dd></div>
            {c.category ? <div><dt>Category</dt><dd>{c.category}</dd></div> : null}
            {c.origin ? <div><dt>Brand origin</dt><dd>{c.origin}</dd></div> : null}
            {c.target ? <div><dt>Target market</dt><dd>{c.target}</dd></div> : null}
            <div><dt>Published</dt><dd><time dateTime={c.date}>{fmtDate(c.date)}</time></dd></div>
            <div>
              <dt>Markets in this case</dt>
              <dd>
                {markets.length ? markets.map((m) => (
                  <Link key={m.id} href={href(lang, `/markets/${m.slug}`)} data-cta="case_market_link" prefetch={false} aria-label={`Influencer marketing in ${m.name}`}><Flag market={m.id} />{m.name}</Link>
                )) : <Link href={href(lang, '/markets')} data-cta="case_all_markets" prefetch={false}>See all markets</Link>}
              </dd>
            </div>
          </dl>
        </Canvas>
      </article>

      <Canvas tone="navy" label="More cases">
        <CvHead eyebrow="More cases" title="Other campaigns|we ran." />
        <div className="pp-cases" style={{ ['--n' as string]: Math.min(others.length, 3) }}>{others.map((o, i) => <ProofCase key={o.slug} c={o} lang={lang} tone={TONES[i % 3]} />)}</div>
        <CvCta lang={lang} to="/about-agency#inquiry" cta="case_bottom_explore_options" label={CTA.agency} note="No brief needed. Tell us your markets and goals." />
      </Canvas>

      <StickyCta lang={lang} to="/about-agency#inquiry" cta="agency_inquiry" label={CTA.agency} />
    </>
  )
}
