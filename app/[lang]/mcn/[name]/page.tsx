// Sample MCN public page on the canvas shell — what the homepage builder produces.
// SAMPLE DATA (data/mcns.ts).
import { notFound } from 'next/navigation'
import '@/styles/content.css'
import '@/styles/pg-proof.css'
import { MCNS, mcnBySlug, rosterOf } from '@/data/mcns'
import { marketById } from '@/data/markets'
import { pageMeta } from '@/lib/seo'
import { Breadcrumbs, RoadmapTag, StickyCta } from '@/components/ui'
import { Canvas, CanvasSplit, CvHead, ArrowCta, CvCta } from '@/components/canvas'
import { Flag, Icon } from '@/components/Icon'
import { CreatorCard } from '@/components/CreatorCard'
import { McnContactForm } from '@/components/content/Interactive'

type P = { params: Promise<{ lang: string; name: string }> }
export const dynamicParams = false
export function generateStaticParams() { return MCNS.map((m) => ({ name: m.slug })) }

export async function generateMetadata({ params }: P) {
  const { lang, name } = await params
  const m = mcnBySlug[name]
  if (!m) return {}
  return pageMeta({ lang, path: `/mcn/${m.slug}`, title: `${m.name} — ${marketById[m.market].adjective} Creator MCN in ${m.city}`, description: `${m.tagline} See the ${m.name} roster, services and contact details on MegaEvolution.` })
}

export default async function McnPublicPage({ params }: P) {
  const { lang, name } = await params
  const m = mcnBySlug[name]
  if (!m) notFound()
  const market = marketById[m.market]
  const roster = rosterOf(m.name).sort((a, b) => b.followers - a.followers).slice(0, 8)
  return (
    <>
      <Canvas tone="navy" label={m.name}>
        <Breadcrumbs lang={lang} items={[{ name: 'For MCNs', path: '/mcn' }, { name: m.name, path: `/mcn/${m.slug}` }]} />
        <div className="cv-head pp-hero">
          <div>
            <span className="pp-mcn-logo" aria-hidden="true">{m.initials}</span>
            <p className="cv-k">MCN · Template: {m.template} <RoadmapTag status="planned" /></p>
            <h1>{m.name}<span className="it">{m.city}, {market.name}.</span></h1>
          </div>
          <div className="cv-side">
            <p className="pp-hero__k"><Flag market={m.market} title={market.name} />{m.tagline}</p>
            <div className="pp-side__btns">
              <a className="btn" href="#contact" data-cta="mcn_page_hero_contact">Send a request<Icon name="arrow" size={16} className="arr" stroke={1.9} /></a>
              <ArrowCta lang={lang} to={`/signup?as=creator&mcn=${m.slug}`} cta="mcn_page_hero_join" ghost>Join {m.name}</ArrowCta>
            </div>
          </div>
        </div>
        <dl className="pp-stats" style={{ ['--n' as string]: m.stats.length }}>
          {m.stats.map((s) => <div key={s.label}><dd className="num">{s.value}</dd><dt>{s.label}</dt></div>)}
        </dl>
      </Canvas>

      <Canvas label="Roster">
        <CvHead eyebrow="Roster" title={`Creators signed to|${m.name}.`}>Numbers come from each creator’s own profile. Sample profiles for the mockup.</CvHead>
        {roster.length ? <div className="cgrid">{roster.map((c) => <CreatorCard key={c.handle} c={c} lang={lang} />)}</div> : <p className="muted">The roster block is empty in this sample.</p>}
        <div className="cv-cta">
          <ArrowCta lang={lang} to={`/creators/${market.slug}`} cta="mcn_page_search_country" dark>Search creators in {market.short}</ArrowCta>
          <ArrowCta lang={lang} to="/about-agency" cta="mcn_page_agency" ghost>Run a multi-country campaign</ArrowCta>
        </div>
      </Canvas>

      <CanvasSplit id="contact">
        <section className="cv cv--navy" aria-label="About">
          <div className="cv__in">
            <p className="cv-k">About</p>
            <h2>What {m.name}<span className="it">does for brands.</span></h2>
            <p>{m.about}</p>
            <ul className="pp-services">{m.services.map((s) => <li key={s}><i aria-hidden="true"><Icon name="check" size={12} stroke={2.6} /></i>{s}</li>)}</ul>
          </div>
        </section>
        <section className="cv" aria-label={`Work with ${m.name}`}>
          <div className="cv__in">
            <p className="cv-k">Work with {m.name}</p>
            <h2>Send<span className="it">a request.</span></h2>
            <McnContactForm mcn={m.name} slug={m.slug} />
          </div>
        </section>
      </CanvasSplit>

      <Canvas tone="navy" label="For creators">
        <CvHead eyebrow="For creators" title={`Are you a creator?|Join ${m.name}.`}>Sign up with this link and “Join {m.name} as my MCN” is ticked for you. {m.name} reviews your application.</CvHead>
        <CvCta lang={lang} to={`/signup?as=creator&mcn=${m.slug}`} cta="mcn_page_join" label={`Join ${m.name}`} note="Made with the MegaEvolution homepage builder · later on a custom domain." />
        <div><ArrowCta lang={lang} to="/mcn" cta="mcn_page_made_with" ghost size="sm">Build a page for your MCN</ArrowCta></div>
      </Canvas>
      <StickyCta lang={lang} to={`/signup?as=creator&mcn=${m.slug}`} cta="join_mcn" label={`Join ${m.name}`} />
    </>
  )
}
