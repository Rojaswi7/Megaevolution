// Video Editing Studio on the canvas shell: navy hero with before/after, a logo strip, the
// portfolio, navy pricing, a split "how it works", a navy agency close, FAQ.
// One primary CTA ("Order a video") that goes straight to checkout.
import '@/styles/studio.css'
import '@/styles/video-editing.css'
import '@/styles/pg-product.css'
import { CTA, href, CLIENT_LOGOS } from '@/data/site'
import { STUDIO, STUDIO_SUBSCRIPTIONS, isTBD } from '@/data/pricing'
import { STUDIO_FAQ } from '@/data/faq'
import { pageMeta, serviceLd, offerLd, abs } from '@/lib/seo'
import { Breadcrumbs, JsonLd, RoadmapTag, StickyCta, TLink } from '@/components/ui'
import { Canvas, CanvasSplit, CvHead, ArrowCta, CvCta } from '@/components/canvas'
import { Icon, Arrow } from '@/components/Icon'
import { Money } from '@/components/Money'
import Portfolio from '@/components/studio/Portfolio'
import BeforeAfter from '@/components/home/BeforeAfter'
import FaqCards from '@/components/home/FaqCards'
import { pct } from '@/components/studio/shared'

type P = { params: Promise<{ lang: string }> }
const PATH = '/video-editing'
const DESC = 'Send raw footage and get short or long videos back, ready for TikTok, Reels and YouTube. Human editors, revisions included, order online by card.'

export async function generateMetadata({ params }: P) {
  const { lang } = await params
  return pageMeta({ lang, path: PATH, title: 'Short Video Editing Service — TikTok, Reels & YouTube Editors', description: DESC })
}

const revisions = isTBD(STUDIO.freeRevisions) ? 'TBD' : String(STUDIO.freeRevisions)

// Each step shows the status the order page uses at that point.
const STEPS = [
  { status: 'Paid', title: 'Order online', text: 'Choose short or long videos and how many. Pay once by card, or use Plus or Max.' },
  { status: 'In queue', title: 'Send your brief and files', text: 'Upload your footage right after paying and say what the video is for. A few lines is enough.' },
  { status: 'Draft ready', title: 'Review the draft', text: 'An editor picks up the order and uploads a draft to your order page.' },
  { status: 'In revision', title: 'Ask for changes', text: `Free revisions are included (${revisions}). More can be added from the order page.` },
  { status: 'Delivered', title: 'Download the final', text: 'Drafts and finals stay in My orders for your whole team.' },
]

const INCLUDED = ['A hook in the first seconds', 'Cuts and pacing', 'Captions in your language', 'Music and sound clean-up', 'Sized for TikTok, Reels, Shorts or YouTube']

export default async function Studio({ params }: P) {
  const { lang } = await params
  return (
    <>
      <JsonLd data={serviceLd({
        name: 'Video Editing Studio', description: DESC, path: PATH,
        offers: STUDIO.products.map((p) => ({ ...offerLd(p.price, 'USD', abs(`${PATH}/checkout`)), name: p.name })),
      })} />

      <Canvas tone="navy" className="cv--hero on-dark pg-hero" label="Video Editing Studio">
        <Breadcrumbs lang={lang} items={[{ name: 'Video Editing Studio', path: PATH }]} />
        <div className="pg-hero__top">
          <CvHead as="h1" eyebrow="Video Editing Studio" title="Raw footage in.|Ready-to-post videos out." />
          <div className="cv-side">
            <h2>Human editors.<span className="it">Cut for every platform.</span></h2>
            <p>Editors who cut for TikTok, Reels and YouTube every day. Order online, send your brief, review the draft. <RoadmapTag status="dev" /></p>
            <div className="cv-side__btns">
              <ArrowCta lang={lang} to={`${PATH}/checkout`} cta="studio_hero_order_video">{CTA.video}</ArrowCta>
              <a className="btn btn--ghost" href="#portfolio" data-cta="studio_hero_see_samples">See sample videos</a>
            </div>
          </div>
        </div>
        <div className="pg-ve-visual">
          <div className="cv-panel cv-panel--white pg-from">
            <p className="cv-k">Prices from</p>
            <ul>
              {STUDIO.products.map((p) => <li key={p.id}><span>{p.name}<small>{p.spec}</small></span><b className="num"><Money usd={p.price} /></b></li>)}
              <li><span>Revisions<small>included with every video</small></span><b className="num">{revisions}</b></li>
            </ul>
            <a className="tlink" href="#pricing" data-cta="studio_hero_see_pricing">See all prices<Arrow size={15} /></a>
          </div>
          <BeforeAfter />
        </div>
      </Canvas>

      <Canvas tight label="Clients" className="pg-logos-c">
        <p className="pg-logos">{CLIENT_LOGOS.map((l) => <b key={l} title={`${l} logo — TODO: real logo file`}>{l}</b>)}<span>Edited for brands across Asia and beyond</span></p>
      </Canvas>

      <Canvas id="portfolio" label="Portfolio" className="ve-pf">
        <CvHead eyebrow="Portfolio" title="Edits by market.|Pick yours.">Korea, Japan and English-speaking audiences cut differently. Samples are placeholders until real videos are added. <RoadmapTag status="planned" /></CvHead>
        <Portfolio orderHref={href(lang, `${PATH}/checkout`)} />
        <CvCta lang={lang} to={`${PATH}/checkout`} cta="studio_portfolio_order" label={CTA.video} note={`Pay once by card. ${revisions} revisions included.`} dark />
      </Canvas>

      <Canvas tone="navy" id="pricing" className="on-dark" label="Pricing">
        <CvHead eyebrow="Pricing" title="Pay per video,|or subscribe.">One-time card checkout, or a monthly plan if you order every month. <RoadmapTag status="dev" /></CvHead>
        <div className="ve-price">
          {STUDIO.products.map((p, i) => (
            <article className={`ve-card ${i === 0 ? 've-card--accent' : ''}`} key={p.id}>
              <p className="ve-card__k">One-time</p>
              <h3 className="h3">{p.name}</h3>
              <p className="ve-card__amt"><b className="num"><Money usd={p.price} /></b><span className="ve-card__per">per video</span></p>
              <p className="ve-card__note">{p.spec} · {p.delivery}</p>
              <ArrowCta lang={lang} to={`${PATH}/checkout?type=${p.id}`} cta={`studio_price_order_${p.id}`} dark={i === 0} ghost={i !== 0} size="sm">{CTA.video}</ArrowCta>
            </article>
          ))}
          {STUDIO_SUBSCRIPTIONS.map((s) => {
            const rec = 'recommended' in s && s.recommended
            return (
              <article key={s.id} className={`ve-card ${rec ? 've-card--rec' : ''}`}>
                <p className="ve-card__k">Monthly {rec ? <span className="tag tag--accent">Recommended</span> : null}</p>
                <h3 className="h3">{s.name}</h3>
                <p className="ve-card__amt"><b className="num"><Money usd={s.monthly} /></b><span className="ve-card__per">/month</span></p>
                <p className="ve-card__note">{isTBD(s.videos) ? 'TBD' : s.videos} videos a month · {pct(s.saving)} off each</p>
                <ArrowCta lang={lang} to={`${PATH}/checkout?plan=${s.id}`} cta={`studio_subscribe_${s.id}`} dark={!rec} size="sm">{`Choose ${s.name}`}</ArrowCta>
              </article>
            )
          })}
        </div>
        <div className="pg-fine">
          <div>
            <p className="cv-k">Every video includes</p>
            <ul>{INCLUDED.map((t) => <li key={t}><Icon name="check" size={15} />{t}</li>)}</ul>
          </div>
          <div>
            <p className="cv-k">Order more, pay less</p>
            <dl>
              {STUDIO.bundles.map((b) => <div key={b.min}><dt>{b.min}+ videos in one order</dt><dd>{pct(b.percent)} off</dd></div>)}
              <div><dt>Each extra revision</dt><dd><Money usd={STUDIO.paidRevision} /></dd></div>
            </dl>
          </div>
          <div>
            <p className="cv-k">Paying</p>
            <ul>
              <li><Icon name="lock" size={15} />Secure card checkout</li>
              <li><Icon name="clock" size={15} />{STUDIO.products[0].delivery}</li>
              <li><Icon name="shield" size={15} />{STUDIO.refundNote}</li>
            </ul>
          </div>
        </div>
      </Canvas>

      <CanvasSplit id="how">
        <Canvas tone="navy" className="on-dark" label="How it works">
          <CvHead eyebrow="How it works" title="Five steps,|one order page." />
          <p className="pg-split__p">You always know which video is where. The tag on each step is the status you’ll see on your order page. <RoadmapTag status="dev" /></p>
          <TLink lang={lang} to="/preview/brand?tab=orders" cta="studio_see_my_orders">See what My orders looks like</TLink>
        </Canvas>
        <Canvas label="Steps">
          <p className="cv-k">From order to final</p>
          <ol className="pg-run">
            {STEPS.map((s, i) => (
              <li key={s.title}><span className="num">{String(i + 1).padStart(2, '0')}</span><div><b>{s.title}<em className="pg-status">{s.status}</em></b><p>{s.text}</p></div></li>
            ))}
          </ol>
        </Canvas>
      </CanvasSplit>

      <CvCta lang={lang} to={`${PATH}/checkout`} cta="studio_after_how_order" label={CTA.video} note="Your brief can be a few lines. We ask if anything is missing." dark center />

      <Canvas tone="navy" className="on-dark" label="Need the creators too?">
        <CvHead eyebrow="Need the creators too?" title="We cast the creators,|then edit what they film.">Our managers find, brief and manage the creators in each market, and the Studio edits their footage.</CvHead>
        <CvCta lang={lang} to="/about-agency" cta="studio_cross_agency" label={CTA.agency} note="No brief needed. A reply within one business day." />
      </Canvas>

      <Canvas id="faq" label="FAQ">
        <FaqCards lang={lang} items={STUDIO_FAQ} title="Before you|order." />
      </Canvas>

      <StickyCta lang={lang} to={`${PATH}/checkout`} cta="order_video" label={CTA.video} />
    </>
  )
}
