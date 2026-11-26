// Creator profile. Public URL is /@handle (rewritten here — see next.config.mjs).
// Job: turn a brand into an order. Primary CTA: "Order a package".
import Link from 'next/link'
import { notFound } from 'next/navigation'
import '@/styles/creators.css'
import '@/styles/workspace.css'
import '@/styles/profile2.css'
import { href, LOCALES, SITE_URL } from '@/data/site'
import { CREATORS, creatorByHandle, creatorsIn, captionMix } from '@/data/creators'
import { marketById } from '@/data/markets'
import { categoryBySlug } from '@/data/categories'
import { packagesFor, audienceFor } from '@/data/rates'
import { mcnBySlug, MCNS } from '@/data/mcns'
import { STUDIO } from '@/data/pricing'
import { pageMeta, abs } from '@/lib/seo'
import { compact, localMoney } from '@/lib/format'
import { Breadcrumbs, JsonLd, RoadmapTag, StickyCta, Cta, TLink } from '@/components/ui'
import { Flag, Icon, PlatformIcon, Arrow } from '@/components/Icon'
import { Verified, CreatorCard, samplePhoto } from '@/components/CreatorCard'
import { SaveButton, GatedButton } from '@/components/client'
import { Money } from '@/components/Money'
import { RateCard, AudiencePanel } from '@/components/creators/ProfileClient'

type P = { params: Promise<{ lang: string; handle: string }> }

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => CREATORS.map((c) => ({ lang, handle: c.handle })))
}
export const dynamicParams = false

export async function generateMetadata({ params }: P) {
  const { lang, handle } = await params
  const c = creatorByHandle[decodeURIComponent(handle)]
  if (!c) return {}
  const m = marketById[c.market]
  const cat = categoryBySlug[c.category]
  const plats = c.platforms.map((p) => p.platform).join(', ')
  return pageMeta({
    lang, path: `/@${c.handle}`, type: 'profile', ogImage: `/og/creator/${c.handle}.png`,
    title: `@${c.handle} — ${cat.label} Creator in ${m.name} · Rates & Audience`,
    description: `${c.name} (@${c.handle}) is a ${cat.noun} creator in ${c.city}, ${m.name} on ${plats}: ${compact(c.followers)} followers, ${c.er}% engagement. See rates from ${localMoney(c.rateLocal, c.currency)} and order a package.`,
  })
}

export default async function Profile({ params }: P) {
  const { lang, handle } = await params
  const c = creatorByHandle[decodeURIComponent(handle)]
  if (!c) notFound()
  const m = marketById[c.market]
  const cat = categoryBySlug[c.category]
  const packages = packagesFor(c)
  const audience = audienceFor(c, m.name)
  const similar = creatorsIn(c.market, c.category).filter((x) => x.handle !== c.handle).slice(0, 4)
  const mcn = c.mcn ? MCNS.find((x) => x.name === c.mcn) : null
  const first = c.name.split(' ')[0]
  const mix = captionMix(c)
  const IMGS = ['c4', 'c5', 'c6', 'c7', 'c8', 'c9', 'c11', 'c12', 'c13', 'c14']
  const off = c.handle.length
  const tiles = [0, 1, 2, 3, 4, 5].map((i) => ({ img: IMGS[(off + i * 3) % IMGS.length], caption: mix[i], tone: (c.tone + i * 3) % 8, views: Math.round(c.avgViews * [1.4, 0.8, 1.1, 0.6, 2.1, 0.9][i]), platform: c.platforms[i % c.platforms.length].platform }))

  const ld = {
    '@context': 'https://schema.org', '@type': 'ProfilePage', url: abs(href(lang, `/@${c.handle}`)), dateModified: '2026-11-19',
    mainEntity: {
      '@type': 'Person', name: c.name, alternateName: `@${c.handle}`, identifier: c.handle, description: c.bio,
      homeLocation: { '@type': 'Place', name: `${c.city}, ${m.name}` }, knowsLanguage: c.langs,
      interactionStatistic: [{ '@type': 'InteractionCounter', interactionType: 'https://schema.org/FollowAction', userInteractionCount: c.followers }],
      makesOffer: { '@type': 'Offer', price: String(c.rateUsd), priceCurrency: 'USD', description: `Sponsored ${cat.noun} content from ${localMoney(c.rateLocal, c.currency)}`, url: `${SITE_URL}/@${c.handle}#rates` },
    },
  }

  return (
    <>
      <JsonLd data={ld} />
      <div className="wrap cp">
        <Breadcrumbs lang={lang} items={[
          { name: 'Creators', path: '/creators' },
          { name: m.name, path: `/creators/${m.slug}` },
          { name: cat.label, path: `/creators/${m.slug}/${c.category}` },
          { name: `@${c.handle}`, path: `/@${c.handle}` },
        ]} />

        <div className="cr-prof">
          <div className="cr-main">
            <header className="cp-hero">
              <div className="cp-hero__ph">
                <img src={samplePhoto(c.handle)} alt="" decoding="async" />
                <span className="cp-hero__plat"><PlatformIcon name={c.platforms[0].platform} size={12} />{compact(c.followers)}</span>
              </div>
              <div className="cp-hero__id">
                <h1 className="cp-hero__h">@{c.handle}{c.verified ? <Verified /> : null}</h1>
                <p className="cp-hero__name">{c.name} <span className="sr">(full name)</span></p>
                <p className="cp-hero__meta">
                  <Link href={href(lang, `/creators/${m.slug}`)} prefetch={false}><Flag market={c.market} title={m.name} />{c.city}, {m.name}</Link>
                  <Link href={href(lang, `/creators/${m.slug}/${c.category}`)} className="cp-pill" prefetch={false}>{cat.label}</Link>
                  <span>{c.langs.join(' · ')}</span>
                </p>
                <p className="cp-hero__bio">{c.bio}</p>
                {mcn ? <p className="cp-hero__mcn"><Icon name="building" size={14} />Managed by <Link className="ulink" href={href(lang, `/mcn/${mcn.slug}`)} prefetch={false}>{mcn.name}</Link></p> : null}
                <dl className="cp-kpis">
                  <div><dt>Followers</dt><dd>{compact(c.followers)}</dd></div>
                  <div><dt>Avg views</dt><dd>{compact(c.avgViews)}</dd></div>
                  <div><dt>Engagement</dt><dd>{c.er}%</dd></div>
                  <div><dt>From</dt><dd>{localMoney(c.rateLocal, c.currency)}</dd></div>
                </dl>
                <div className="cp-act">
                  <a className="btn" href="#rates" data-cta="profile_order_package_top">Order a package<Arrow /></a>
                  <SaveButton handle={c.handle} label />
                  <GatedButton lang={lang} reason="export_pdf_profile" title="Export this profile as a PDF" text="Free account needed to export rates and audience as a PDF.">Export PDF</GatedButton>
                  <RoadmapTag status="dev" />
                </div>
              </div>
            </header>

            <section aria-labelledby="h-chan">
              <div className="cp-sechead"><h2 className="cp-h" id="h-chan">Channels</h2></div>
              <table className="cp-tbl">
                <thead><tr><th scope="col">Platform</th><th scope="col">Followers</th><th scope="col">Avg views</th><th scope="col">Eng.</th><th scope="col">Posts</th></tr></thead>
                <tbody>
                  {c.platforms.map((p) => (
                    <tr key={p.platform}>
                      <td><span><PlatformIcon name={p.platform} size={16} />{p.platform}</span></td>
                      <td>{compact(p.followers)}</td>
                      <td>{compact(p.avgViews)}</td>
                      <td>{p.er}%</td>
                      <td>{p.posts}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="cp-soon"><Icon name="bag" size={14} />TikTok Shop sales per creator, coming soon. <Link className="ulink" href={href(lang, '/tools/commerce-data')} data-cta="profile_commerce_waitlist" prefetch={false}>Join the waitlist</Link><RoadmapTag status="planned" /></p>
            </section>

            <section aria-labelledby="h-recent">
              <div className="cp-sechead"><h2 className="cp-h" id="h-recent">Recent content</h2><small>Sample posts</small></div>
              <div className="cp-tiles">
                {tiles.map((t, i) => (
                  <div className="cp-tile" key={i} title={t.caption}>
                    <img src={`/sample/${t.img}.jpg`} alt="" loading="lazy" decoding="async" />
                    <span><PlatformIcon name={t.platform} size={12} mono /><i><Icon name="play" size={10} stroke={2.2} />{compact(t.views)}</i></span>
                  </div>
                ))}
              </div>
            </section>

            <AudiencePanel lang={lang} handle={c.handle} audience={audience} />

            <section className="cp-cross" aria-label="More services">
              <Link href={href(lang, '/video-editing')} data-cta="profile_cross_sell_editing" prefetch={false}>
                <span><b>Need {first}’s video edited?</b><small>Ad-ready edits <Money usd={STUDIO.addOnFrom} from /></small></span><Arrow />
              </Link>
              <Link className="cp-cross--dark" href={href(lang, `/about-agency?market=${m.slug}`)} data-cta="profile_cross_sell_agency" prefetch={false}>
                <span><b>Running more than one country?</b><small>One manager, plus a local one in {m.name}.</small></span><Arrow />
              </Link>
            </section>
          </div>

          <aside className="cr-side">
            <RateCard lang={lang} handle={c.handle} name={c.name} currency={c.currency} packages={packages} />
          </aside>
        </div>

        {similar.length ? (
          <section className="sec--tight cr-similar" aria-labelledby="h-similar">
            <div className="cr-similar__head">
              <h2 className="h3" id="h-similar">More {cat.noun} creators in {m.name}</h2>
              <TLink lang={lang} to={`/creators/${m.slug}/${c.category}`} cta="profile_see_hub">See all {cat.noun} creators in {m.short}</TLink>
            </div>
            <div className="cgrid">{similar.map((s) => <CreatorCard key={s.handle} c={s} lang={lang} />)}</div>
            <p className="cr-hublinks">
              Also browse <Link className="ulink" href={href(lang, `/creators/${m.slug}`)} prefetch={false}>all creators in {m.name}</Link>, read about <Link className="ulink" href={href(lang, `/markets/${m.slug}`)} prefetch={false}>influencer marketing in {m.name}</Link>, or <Link className="ulink" href={href(lang, '/creators')} prefetch={false}>search every market</Link>.
            </p>
          </section>
        ) : null}
      </div>

      <StickyCta lang={lang} to={`/@${c.handle}#rates`} cta="order_package" label="Order a package" note={`from ${localMoney(c.rateLocal, c.currency)}`} />
    </>
  )
}
