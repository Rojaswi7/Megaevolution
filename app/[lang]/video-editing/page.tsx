// Video Editing Studio. Sells edited videos: one primary CTA ("Order a video") that goes straight to checkout.
import '@/styles/studio.css'
import '@/styles/video-editing.css'
import '@/styles/tools-hub2.css'
import '@/styles/ve2.css'
import { CTA } from '@/data/site'
import { STUDIO, STUDIO_SUBSCRIPTIONS, isTBD } from '@/data/pricing'
import { STUDIO_FAQ } from '@/data/faq'
import { pageMeta, serviceLd, offerLd, abs } from '@/lib/seo'
import { Cta, TLink, Breadcrumbs, JsonLd, RoadmapTag, StickyCta } from '@/components/ui'
import { Icon } from '@/components/Icon'
import { Money } from '@/components/Money'
import SwipeCompare, { type SwipeSample } from '@/components/studio/SwipeCompare'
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
  { status: 'Paid', title: 'Order online', text: 'Pick short or long videos. Pay by card or plan.' },
  { status: 'In queue', title: 'Send files', text: 'Upload footage and a few lines on the goal.' },
  { status: 'Draft ready', title: 'Review the draft', text: 'An editor uploads a draft to your order page.' },
  { status: 'In revision', title: 'Ask for changes', text: `${revisions} free revisions included.` },
  { status: 'Delivered', title: 'Download', text: 'Finals stay in My orders for your team.' },
]

const INCLUDED = ['Hook in the first seconds', 'Cuts and pacing', 'Captions in your language', 'Music and sound clean-up', 'Sized for every platform']

// Placeholder samples: stock stills stand in for raw and edited clips until real ones are supplied.
const HERO: SwipeSample = { img: '/sample/c13.jpg', hook: 'Wait for the last one', caption: 'three picks I would buy again', platform: 'TikTok', time: '01:12' }
const HERO_2: SwipeSample = { img: '/sample/c6.jpg', hook: 'Made in 10 minutes', caption: 'save it for tonight', platform: 'Instagram', time: '00:39' }
const HERO_3: SwipeSample = { img: '/sample/c8.jpg', hook: 'Do not skip step two', caption: 'full routine in one minute', platform: 'YouTube', time: '00:58' }
const SAMPLES: (SwipeSample & { place: string; style: string })[] = [
  { img: '/sample/c5.jpg', hook: 'Nobody tells you this', caption: 'swipe for the full routine', platform: 'Instagram', place: 'Seoul', style: 'Fast cuts, bold captions', time: '00:48' },
  { img: '/sample/c7.jpg', hook: 'POV: day one', caption: 'first try honest review', platform: 'TikTok', place: 'Tokyo', style: 'Calm pacing, soft grade', time: '02:05' },
  { img: '/sample/c9.jpg', hook: 'Under 5 minutes', caption: 'save this for later', platform: 'YouTube', place: 'Ho Chi Minh City', style: 'Tutorial, step titles', time: '03:30' },
  { img: '/sample/c11.jpg', hook: 'Is it worth it?', caption: 'watch before you buy', platform: 'TikTok', place: 'Bangkok', style: 'Punchy, meme beats', time: '00:57' },
  { img: '/sample/c12.jpg', hook: 'Real results, 2 weeks', caption: 'before and after inside', platform: 'Instagram', place: 'Jakarta', style: 'Clean, product close-ups', time: '01:34' },
  { img: '/sample/c14.jpg', hook: 'Try this tonight', caption: 'link is in my bio', platform: 'YouTube', place: 'Manila', style: 'Warm grade, music-led', time: '01:20' },
]

export default async function Studio({ params }: P) {
  const { lang } = await params
  return (
    <>
      <JsonLd data={serviceLd({
        name: 'Video Editing Studio', description: DESC, path: PATH,
        offers: STUDIO.products.map((p) => ({ ...offerLd(p.price, 'USD', abs(`${PATH}/checkout`)), name: p.name })),
      })} />

      <div className="wrap">
        <Breadcrumbs lang={lang} items={[{ name: 'Video Editing Studio', path: PATH }]} />
        <section className="ve2-hero">
          <div className="ve2-hero__copy">
            <p className="eyebrow">Video Editing Studio <RoadmapTag status="dev" /></p>
            <h1 className="ve2-hero__h">Raw footage in. <span className="it">Posts out.</span></h1>
            <p className="ve2-hero__lede">Human editors for TikTok, Reels and YouTube. Order, brief, review.</p>
            <div className="ve2-hero__cta">
              <Cta lang={lang} to={`${PATH}/checkout`} cta="studio_hero_order_video">{CTA.video}</Cta>
              <a className="tlink" href="#samples" data-cta="studio_hero_see_samples">See samples</a>
            </div>
            <ul className="ve2-facts">
              {STUDIO.products.map((p) => <li key={p.id}><span>{p.name}</span><b><Money usd={p.price} from /></b></li>)}
              <li><span>Revisions</span><b>{revisions} free</b></li>
              <li><span>Delivery</span><b>{STUDIO.products[0].delivery}</b></li>
            </ul>
          </div>
          <div className="ve2-hero__demo">
            <div className="ve2-hero__pair"><SwipeCompare s={HERO} auto size="lg" /><SwipeCompare s={HERO_2} auto delay={1100} /><SwipeCompare s={HERO_3} auto delay={2200} /></div>
            <p className="ve2-hint">Drag to compare raw and edited</p>
          </div>
        </section>
      </div>

      <section className="wrap ve2-sec" id="samples" aria-labelledby="h-samples">
        <div className="ve2-head">
          <h2 className="ve2-h" id="h-samples">Edits <span className="it">by market.</span></h2>
          <small>Hover or tap to see the edit. Sample stills for now.</small>
        </div>
        <div className="ve2-samples">
          {SAMPLES.map((s) => (
            <figure key={s.place}>
              <SwipeCompare s={{ ...s, label: s.place }} simple />
              <figcaption><b>{s.place}</b><small>{s.style}</small></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="wrap ve2-sec" id="pricing" aria-labelledby="h-price">
        <div className="ve2-head">
          <h2 className="ve2-h" id="h-price">Pay per video, <span className="it">or subscribe.</span></h2>
          <small>Monthly saves if you order often. <RoadmapTag status="dev" /></small>
        </div>
        <div className="ve2-price">
          {STUDIO.products.map((p) => (
            <article className="ve2-card" key={p.id}>
              <p className="ve2-card__k">One-time</p>
              <h3>{p.name}</h3>
              <p className="ve2-card__amt"><b><Money usd={p.price} /></b><span>per video</span></p>
              <p className="ve2-card__note">{p.spec} · {p.delivery}</p>
              <Cta lang={lang} to={`${PATH}/checkout?type=${p.id}`} cta={`studio_price_order_${p.id}`} block variant="ghost">{CTA.video}</Cta>
            </article>
          ))}
          {STUDIO_SUBSCRIPTIONS.map((s) => {
            const rec = 'recommended' in s && s.recommended
            return (
              <article key={s.id} className={`ve2-card ${rec ? 've2-card--dark on-dark' : ''}`}>
                <p className="ve2-card__k">Monthly {rec ? <span className="tag tag--accent">Recommended</span> : null}</p>
                <h3>{s.name}</h3>
                <p className="ve2-card__amt"><b><Money usd={s.monthly} /></b><span>/month</span></p>
                <p className="ve2-card__note">{isTBD(s.videos) ? 'TBD' : s.videos} videos a month · {pct(s.saving)} off each</p>
                <Cta lang={lang} to={`${PATH}/checkout?plan=${s.id}`} cta={`studio_subscribe_${s.id}`} block variant={rec ? 'accent' : 'ghost'}>Choose {s.name}</Cta>
              </article>
            )
          })}
        </div>
        <ul className="ve2-incl">{INCLUDED.map((t) => <li key={t}><Icon name="check" size={14} stroke={2.4} />{t}</li>)}</ul>
        <p className="ve2-fine">{STUDIO.bundles.map((b) => `${pct(b.percent)} off ${b.min}+ videos`).join(' · ')} · Extra revision <Money usd={STUDIO.paidRevision} /> · {STUDIO.refundNote}</p>
      </section>

      <section className="wrap ve2-sec" id="how" aria-labelledby="h-how">
        <div className="ve2-head">
          <h2 className="ve2-h" id="h-how">Five steps, <span className="it">one order page.</span></h2>
          <small>Each tag is the status you’ll see.</small>
        </div>
        <ol className="ve2-steps">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <div className="ve2-steps__top"><span className="ve2-steps__n">{i + 1}</span><span className="ve2-steps__s">{s.status}</span></div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="ve2-after"><TLink lang={lang} to="/preview/brand?tab=orders" cta="studio_see_my_orders">See what My orders looks like</TLink></p>
        <p className="th2-agency"><Icon name="users" size={16} /><span><b>Need creators too?</b> We cast them, then edit what they film.</span><TLink lang={lang} to="/about-agency" cta="studio_cross_agency">{CTA.agency}</TLink></p>
      </section>

      <section className="wrap sec" id="faq">
        <FaqCards lang={lang} items={STUDIO_FAQ} title="Before you|order." />
      </section>

      <StickyCta lang={lang} to={`${PATH}/checkout`} cta="order_video" label={CTA.video} />
    </>
  )
}
