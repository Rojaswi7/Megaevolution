// One SEO page per tool, with an interactive demo of the screen it will have.
import Link from 'next/link'
import { notFound } from 'next/navigation'
import '@/styles/tools.css'
import '@/styles/tools-hub2.css'
import '@/styles/tool-page2.css'
import { href, CTA, LOCALES } from '@/data/site'
import { TOOLS, toolBySlug } from '@/data/tools'
import { TOOL_FROM, PAY_PER_USE, TOOL_PLANS } from '@/data/pricing'
import { pageMeta, productLd, offerLd, abs } from '@/lib/seo'
import { Cta, TLink, Breadcrumbs, JsonLd, RoadmapTag, StickyCta } from '@/components/ui'
import { Icon } from '@/components/Icon'
import { Money } from '@/components/Money'
import ToolDemo from '@/components/tools/demos'
import FaqCards from '@/components/home/FaqCards'

type P = { params: Promise<{ lang: string; tool: string }> }
const ICON: Record<string, string> = { 'ai-listup': 'list', 'performance-report': 'chart', 'ai-video-edit': 'film', 'commerce-data': 'bag', 'script-studio': 'pen' }
// Headline split for the two-line title: bold line | italic line.
const HEAD: Record<string, string> = {
  'ai-listup': 'Paste a brief.|Get checked creators.',
  'performance-report': 'One report|your client reads.',
  'ai-video-edit': 'Script or clip in.|Sample video out.',
  'commerce-data': 'See which creators|really sell.',
  'script-studio': 'Scripts that pass|brand guidelines.',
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
  const ppu = (PAY_PER_USE as any)[t.slug]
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

      <div className="wrap">
        <Breadcrumbs lang={lang} items={[{ name: 'Tools', path: '/tools' }, { name: t.name, path }]} />
        <header className="tp-hero">
          <span className="tp-hero__ico" aria-hidden="true"><Icon name={ICON[t.slug]} size={24} /></span>
          <div className="tp-hero__copy">
            <p className="tp-kicker">{t.name}{t.comingSoon ? <span className="tl2__soon">Soon</span> : null}<RoadmapTag status={t.status} /></p>
            <h1 className="tp-hero__h">{HEAD[t.slug].split('|')[0]} <span className="it">{HEAD[t.slug].split('|')[1]}</span></h1>
            <p className="tp-hero__lede">{t.description}</p>
            <div className="tp-hero__row">
              <a className="btn" href="#demo" data-cta={`tool_hero_try_${t.slug}`}>{tryLabel}<Icon name="arrow" size={16} className="arr" stroke={1.9} /></a>
              <p className="tp-hero__price"><b><Money usd={TOOL_FROM[t.slug]} from per="/mo" /></b><span>or <Money usd={ppu.price} /> {ppu.unit}</span></p>
            </div>
          </div>
        </header>
      </div>

      {/* demo */}
      <section className="wrap tp-demo" id="demo" aria-labelledby="h-demo">
        <div className="tp-head">
          <h2 className="tl2-h" id="h-demo">{t.comingSoon ? 'A first look' : 'Try it'} <span className="it">with sample data.</span></h2>
          <small>A working mock. Nothing you type is sent.</small>
        </div>
        <ToolDemo slug={t.slug} lang={lang} />
        <div className="tp-after">
          <Cta lang={lang} to={t.comingSoon ? `${path}#demo` : `/signup?tool=${t.slug}`} cta={`tool_demo_cta_${t.slug}`}>{t.comingSoon ? 'Join the waitlist' : `Start free with ${t.name}`}</Cta>
        </div>
      </section>

      {/* how it works + what you get */}
      <section className="wrap tp-how" id="how">
        <div>
          <h2 className="tl2-h">How it <span className="it">works.</span></h2>
          <ol className="tp-steps">
            {t.steps.map((s, i) => <li key={s.title}><span className="tp-steps__n">{i + 1}</span><div><h3>{s.title}</h3><p>{s.text}</p></div></li>)}
          </ol>
        </div>
        <div id="features">
          <h2 className="tl2-h">What you <span className="it">get.</span></h2>
          <ul className="tp-feats">
            {t.features.map((f) => <li key={f.title}><Icon name="check" size={14} stroke={2.4} /><div><h3>{f.title}</h3><p>{f.text}</p></div></li>)}
          </ul>
        </div>
      </section>

      {/* pricing */}
      <section className="wrap tp-plan" id="pricing" aria-labelledby="h-price">
        <div className="tp-plan__bar">
          <h2 className="tl2-h" id="h-price">Pricing</h2>
          <ul className="tp-plan__chips">
            <li><span>Pay per use</span><b><Money usd={ppu.price} /> <small>{ppu.unit}</small></b></li>
            {paid.map((p) => <li key={p.id}><span>{p.name}</span><b><Money usd={p.monthly} per="/mo" /></b></li>)}
            <li><span>Enterprise</span><b>Let’s talk</b></li>
          </ul>
          <Cta lang={lang} to="/pricing" cta={`tool_strip_choose_plan_${t.slug}`}>{CTA.plan}</Cta>
        </div>
        <p className="th2-agency"><Icon name="users" size={16} /><span><b>Want us to do it?</b> A campaign manager runs {t.name} for you.</span><TLink lang={lang} to="/about-agency" cta={`tool_cross_agency_${t.slug}`}>{CTA.agency}</TLink></p>
      </section>

      {/* FAQ */}
      <section className="wrap sec" id="faq">
        <FaqCards lang={lang} items={t.faq} title={`About|${t.name}.`} />
      </section>

      {/* other tools */}
      <section className="wrap tp-more" aria-labelledby="h-more">
        <div className="tp-head"><h2 className="tl2-h" id="h-more">More <span className="it">tools.</span></h2><TLink lang={lang} to="/tools" cta="tool_more_all">All tools</TLink></div>
        <ul className="tp-more__list">
          {others.map((o) => (
            <li key={o.slug}><Link href={href(lang, `/tools/${o.slug}`)} prefetch={false} data-cta={`tool_more_${o.slug}`}><span className="tl2__ico"><Icon name={ICON[o.slug]} size={17} /></span><span><b>{o.name}</b><small>{o.job}</small></span><Icon name="arrow" size={15} /></Link></li>
          ))}
        </ul>
      </section>

      <StickyCta lang={lang} to="/pricing" cta="choose_plan" label={CTA.plan} />
    </>
  )
}
