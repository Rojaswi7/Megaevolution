// Tools hub: a live preview, a card per tool in campaign order, then the plan table.
// Primary CTA: Choose plan.
import Link from 'next/link'
import '@/styles/tools.css'
import '@/styles/tools-hub.css'
import '@/styles/tools-hub2.css'
import { href, CTA } from '@/data/site'
import { TOOLS, type Tool } from '@/data/tools'
import { TOOL_FROM, TOOL_PLANS } from '@/data/pricing'
import { PRICING_FAQ } from '@/data/faq'
import { pageMeta, productLd, offerLd, abs, itemListLd } from '@/lib/seo'
import { Cta, TLink, SectionHead, Breadcrumbs, JsonLd, RoadmapTag, StickyCta } from '@/components/ui'
import { Icon, Arrow } from '@/components/Icon'
import { Money } from '@/components/Money'
import PlanTable from '@/components/tools/PlanTable'
import ToolsShowcase from '@/components/home/ToolsShowcase'
import FaqCards from '@/components/home/FaqCards'

type P = { params: Promise<{ lang: string }> }
const DESC = 'Five tools for influencer marketing: build creator lists from a brief, report on campaigns, draft videos and scripts, and see TikTok Shop sales per creator. Monthly, yearly or pay per use.'
const TOOL_ICON: Record<string, string> = { 'ai-listup': 'list', 'performance-report': 'chart', 'ai-video-edit': 'film', 'commerce-data': 'bag', 'script-studio': 'pen' }
// The order a campaign actually runs in.
const FLOW: [string, string][] = [['Find', 'ai-listup'], ['Check sales', 'commerce-data'], ['Script', 'script-studio'], ['Draft', 'ai-video-edit'], ['Report', 'performance-report']]
const toolBySlug = Object.fromEntries(TOOLS.map((t) => [t.slug, t]))

export async function generateMetadata({ params }: P) {
  const { lang } = await params
  return pageMeta({ lang, path: '/tools', title: 'Influencer Marketing Tools & Plans — AI Listup, Reports, Scripts', description: DESC })
}

function ToolRow({ t, lang, n, step }: { t: Tool; lang: string; n: number; step: string }) {
  return (
    <li className={`tl2 ${t.comingSoon ? 'tl2--soon' : ''}`}>
      <span className="tl2__n">{String(n).padStart(2, '0')}</span>
      <span className="tl2__ico"><Icon name={TOOL_ICON[t.slug]} size={18} /></span>
      <span className="tl2__t">
        <b><Link className="tl2__link" href={href(lang, `/tools/${t.slug}`)} prefetch={false} data-cta={`tools_card_title_${t.slug}`}>{t.name}</Link><em className="tl2__step">{step}</em>{t.comingSoon ? <i className="tl2__soon">Soon</i> : null}</b>
        <small>{t.job}</small>
      </span>
      <span className="tl2__price"><Money usd={TOOL_FROM[t.slug]} from per="/mo" /></span>
      <span className="tl2__go" aria-hidden="true"><Arrow size={16} /></span>
    </li>
  )
}

export default async function ToolsHub({ params }: P) {
  const { lang } = await params
  return (
    <>
      <JsonLd data={[
        itemListLd(TOOLS.map((t) => ({ name: t.name, url: `/tools/${t.slug}` }))),
        productLd({
          name: 'MegaEvolution tools', description: DESC, path: '/tools',
          offers: TOOL_PLANS.filter((p) => !('contact' in p && p.contact)).map((p) => ({ ...offerLd(p.monthly, 'USD', abs('/pricing')), name: `${p.name} plan, monthly` })),
        }),
      ]} />

      <div className="wrap"><Breadcrumbs lang={lang} items={[{ name: 'Tools', path: '/tools' }]} /></div>

      <section className="wrap th2-hero">
        <div>
          <p className="eyebrow">Tools <RoadmapTag status="dev" /></p>
          <h1 className="th2-hero__h">Our managers’ tools, <span className="it">open to you.</span></h1>
        </div>
        <div className="th2-hero__side">
        <p className="th2-hero__lede">Five tools, one per campaign job. Pay per run or by plan.</p>
        <div className="th2-hero__cta">
          <Cta lang={lang} to="/tools#plans" cta="tools_hero_choose_plan">{CTA.plan}</Cta>
          <TLink lang={lang} to="/signup?plan=free" cta="tools_hero_start_free">{CTA.startFree}</TLink>
        </div>
        </div>
      </section>

      <section className="wrap th2-list" aria-labelledby="h-all">
        <div className="th2-head"><h2 className="th2-h" id="h-all">All tools, <span className="it">in campaign order.</span></h2><small>Monthly or pay per use</small></div>
        <ol className="tl2s">
          {FLOW.map(([k, s], i) => <ToolRow key={s} t={toolBySlug[s]} lang={lang} n={i + 1} step={k} />)}
        </ol>
      </section>

      <section className="wrap th2-demo" aria-label="Try a tool">
        <ToolsShowcase lang={lang} />
        <p className="th2-agency"><Icon name="users" size={16} /><span><b>Short on time?</b> Our managers run them for you.</span><TLink lang={lang} to="/about-agency" cta="tools_cross_agency">{CTA.agency}</TLink></p>
      </section>

      <section className="wrap sec th2-plans" id="plans">
        <SectionHead eyebrow="Plans" title="Monthly, yearly|or per use.">Start free, upgrade later. <RoadmapTag status="planned" /></SectionHead>
        <PlanTable lang={lang} source="tools" payPerUse={false} />
        <div className="row tl-after">
          <TLink lang={lang} to="/pricing" cta="tools_to_pricing">Compare on the pricing page</TLink>
        </div>
      </section>

      <section className="wrap sec" id="faq">
        <FaqCards lang={lang} items={PRICING_FAQ} title="Plans and|billing." />
      </section>

      <StickyCta lang={lang} to="/tools#plans" cta="choose_plan" label={CTA.plan} />
    </>
  )
}
