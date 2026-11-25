// One SEO page per tool on the canvas shell: navy hero with the working demo as its visual,
// a split canvas (what you get | how it runs + price), a navy "we run it for you" close
// with the other tools, FAQ.
import Link from 'next/link'
import { notFound } from 'next/navigation'
import '@/styles/tools.css'
import '@/styles/pg-product.css'
import { href, CTA, LOCALES } from '@/data/site'
import { TOOLS, toolBySlug } from '@/data/tools'
import { TOOL_FROM, PAY_PER_USE, TOOL_PLANS } from '@/data/pricing'
import { pageMeta, productLd, offerLd, abs } from '@/lib/seo'
import { Breadcrumbs, JsonLd, RoadmapTag, StickyCta } from '@/components/ui'
import { Canvas, CanvasSplit, CvHead, ArrowCta, CvCta } from '@/components/canvas'
import { Icon, Arrow } from '@/components/Icon'
import { Money } from '@/components/Money'
import ToolDemo from '@/components/tools/demos'
import FaqCards from '@/components/home/FaqCards'

type P = { params: Promise<{ lang: string; tool: string }> }
const ICON: Record<string, string> = { 'ai-listup': 'list', 'performance-report': 'chart', 'ai-video-edit': 'film', 'commerce-data': 'bag', 'script-studio': 'pen' }
// Headline split for the two-line title: bold line | italic line.
const HEAD: Record<string, string> = {
  'ai-listup': 'Paste a brief.|Get a checked creator list.',
  'performance-report': 'One campaign report|your client can read.',
  'ai-video-edit': 'From script or raw clip|to a sample video.',
  'commerce-data': 'See which creators|really sell.',
  'script-studio': 'Scripts that pass|the brand’s guidelines.',
}

export const dynamicParams = false
export function generateStaticParams() {
  return LOCALES.flatMap((lang) => TOOLS.map((t) => ({ lang, tool: t.slug })))
}

export async function generateMetadata({ params }: P) {
  const { lang, tool } = await params
  const t = toolBySlug[tool]
  if (!t) return {}
  return pageMeta({ lang, path: `/tools/${t.slug}`, title: t.title, description: t.description })
}

export default async function ToolPage({ params }: P) {
  const { lang, tool } = await params
  const t = toolBySlug[tool]
  if (!t) notFound()
  const path = `/tools/${t.slug}`
  const ppu = (PAY_PER_USE as Record<string, { price: number | 'TBD'; unit: string }>)[t.slug]
  const tryLabel = t.comingSoon ? 'Join the waitlist' : `Try ${t.name}`
  const others = TOOLS.filter((x) => x.slug !== t.slug)
  const paid = TOOL_PLANS.filter((p) => typeof p.monthly !== 'number' || p.monthly > 0).filter((p) => !('contact' in p && p.contact))

  return (
    <>
      <JsonLd data={productLd({
        name: t.name, description: t.description, path,
        offers: [
          { ...offerLd(TOOL_FROM[t.slug], 'USD', abs('/pricing')), name: `${t.name} on a monthly plan` },
          { ...offerLd(ppu.price, 'USD', abs('/pricing#pay-per-use')), name: `${t.name}, ${ppu.unit}` },
        ],
      })} />

      <Canvas tone="navy" className="cv--hero on-dark pg-hero" label={t.name}>
        <Breadcrumbs lang={lang} items={[{ name: 'Tools', path: '/tools' }, { name: t.name, path }]} />
        <div className="pg-hero__top">
          <div className="cv-head cv-head--solo">
            <div>
              <p className="cv-k pg-k"><Icon name={ICON[t.slug]} size={15} />{t.name} {t.comingSoon ? <span className="tag tag--soon">Coming soon</span> : null} <RoadmapTag status={t.status} /></p>
              <h1>{HEAD[t.slug].split('|')[0]}<span className="it">{HEAD[t.slug].split('|')[1]}</span></h1>
            </div>
          </div>
          <div className="cv-side">
            <h2><Money usd={TOOL_FROM[t.slug]} from per="/month" /><span className="it">or <Money usd={ppu.price} /> {ppu.unit}.</span></h2>
            <p>{t.description}</p>
            <div className="cv-side__btns">
              <a className="btn" href="#demo" data-cta={`tool_hero_try_${t.slug}`}>{tryLabel}<Arrow /></a>
              <ArrowCta lang={lang} to="/pricing" cta={`tool_hero_pricing_${t.slug}`} ghost>See plans and pricing</ArrowCta>
            </div>
          </div>
        </div>
        <div className="pg-demo cv-panel cv-panel--white" id="demo">
          <div className="pg-demo__head">
            <p className="cv-k">{t.comingSoon ? 'A first look' : 'Try it here'} · sample data</p>
            <small>A working mock of the real screen. Nothing you type is sent.</small>
          </div>
          <ToolDemo slug={t.slug} lang={lang} />
        </div>
      </Canvas>

      <CanvasSplit id="how">
        <Canvas tone="navy" className="on-dark" label="What you get">
          <CvHead eyebrow="What you get" title={`Inside|${t.name}.`} />
          <ul className="pg-feat">
            {t.features.map((f) => (
              <li key={f.title}><span><Icon name="check" size={16} /></span><div><b>{f.title}</b><small>{f.text}</small></div></li>
            ))}
          </ul>
        </Canvas>
        <Canvas label="How it works">
          <p className="cv-k">How it works · {t.steps.length} steps</p>
          <ol className="pg-run">
            {t.steps.map((s, i) => (
              <li key={s.title}><span className="num">{String(i + 1).padStart(2, '0')}</span><div><b>{s.title}</b><p>{s.text}</p></div></li>
            ))}
          </ol>
          <div className="pg-proof" id="pricing">
            <dl>
              <div><dt>Pay per use</dt><dd className="num"><Money usd={ppu.price} /></dd><small>{ppu.unit}</small></div>
              {paid.slice(0, 2).map((p) => <div key={p.id}><dt>{p.name} plan</dt><dd className="num"><Money usd={p.monthly} /></dd><small>per month</small></div>)}
            </dl>
            <p>Enterprise: custom limits and a named manager. Prices marked TBD are still being set.</p>
          </div>
        </Canvas>
      </CanvasSplit>

      <CvCta lang={lang} to={t.comingSoon ? `${path}#demo` : `/signup?tool=${t.slug}`} cta={`tool_demo_cta_${t.slug}`} label={t.comingSoon ? 'Join the waitlist' : `Start free with ${t.name}`} note="No card needed. Move to a plan when you run it every month." dark center />

      <Canvas tone="navy" className="on-dark" label="Want us to do it for you?">
        <CvHead eyebrow="Want us to do it for you?" title="We run it|for you.">Casting, briefs in each creator’s language, drafts and the final report. You approve the creators and the budget.</CvHead>
        <ul className="pg-more" aria-label="More tools">
          {others.map((o) => (
            <li key={o.slug}><Link href={href(lang, `/tools/${o.slug}`)} prefetch={false} data-cta={`tool_more_${o.slug}`}><Icon name={ICON[o.slug]} size={18} /><span><b>{o.name}</b><small>{o.job}</small></span><Arrow size={15} /></Link></li>
          ))}
        </ul>
        <CvCta lang={lang} to="/about-agency" cta={`tool_cross_agency_${t.slug}`} label={CTA.agency} note="No brief needed. A reply within one business day." />
      </Canvas>

      <Canvas id="faq" label="FAQ">
        <FaqCards lang={lang} items={t.faq} title={`About|${t.name}.`} />
        <div className="cv-cta">
          <a className="btn btn--dark" href="#demo" data-cta={`tool_faq_try_${t.slug}`}>{tryLabel}<Arrow /></a>
          <ArrowCta lang={lang} to="/pricing" cta={`tool_faq_pricing_${t.slug}`} ghost>Pricing</ArrowCta>
        </div>
      </Canvas>

      <StickyCta lang={lang} to="/pricing" cta="choose_plan" label={CTA.plan} />
    </>
  )
}
