'use client'
// "Start a campaign": the pitch and what happens next on the left, a three-question form card on the right.
// Mock only — it validates, shows success and fires track().
import Link from 'next/link'
import { useState } from 'react'
import { href, PROOF } from '@/data/site'
import { MARKETS, REGIONS } from '@/data/markets'
import { Flag, Icon, Arrow } from '../Icon'
import { track } from '@/lib/track'

const STEPS = ['A local team reads your brief', 'You get a shortlist with rates', 'You approve, then we launch']

export default function BriefForm({ lang }: { lang: string }) {
  const [product, setProduct] = useState('')
  const [picked, setPicked] = useState<string[]>([])
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    track('form_submitted', { form: 'brief', source: 'home', markets: picked.join(',') })
  }

  return (
    <div className="hm-brief" data-lg data-lg-rim="40" data-lg-bend="110" data-lg-blur="1.4">
      <div className="hm-brief__intro">
        <p className="eyebrow">Start a campaign</p>
        <h2 className="h2">Tell us about <span className="it it--inline">your launch.</span></h2>
        <p className="lede">Free. We reply within one business day.</p>
        <ol className="hm-brief__steps" aria-label="What happens next">
          {STEPS.map((s, i) => <li key={s}><i>{i + 1}</i><span>{s}</span></li>)}
        </ol>
        <ul className="hm-brief__ok">{PROOF.approvals.map((a) => <li key={a}><Icon name="check" size={14} />{a}</li>)}</ul>
      </div>

      {sent ? (
        <div className="hm-brief__card hm-brief__done" role="status">
          <span className="hm-brief__tick"><Icon name="check" size={22} /></span>
          <h3 className="h3">Brief received.</h3>
          <p>We’ll reply to {email} within one business day.</p>
          <div className="row">
            <button className="btn btn--dark btn--sm" onClick={() => setSent(false)}>Edit brief</button>
            <Link className="tlink" href={href(lang, '/creators')} data-cta="brief_done_search">Search creators meanwhile<Arrow size={15} /></Link>
          </div>
        </div>
      ) : (
        <form className="hm-brief__card" onSubmit={submit}>
          <div className="hm-field">
            <label htmlFor="bf-product">What are you launching?</label>
            <input id="bf-product" className="input" value={product} onChange={(e) => setProduct(e.target.value)} placeholder="e.g. A sunscreen for humid weather" required />
          </div>

          <fieldset className="hm-field">
            <legend>Where?</legend>
            <div className="hm-brief__chips" role="group" aria-label="Markets">
              {MARKETS.map((m) => (
                <button type="button" key={m.id} className="chip" aria-pressed={picked.includes(m.id)} onClick={() => toggle(m.id)}><Flag market={m.id} />{m.name}</button>
              ))}
              {REGIONS.map((r) => (
                <button type="button" key={r.id} className="chip" aria-pressed={picked.includes(r.id)} onClick={() => toggle(r.id)}><Icon name="globe" size={14} />{r.name}</button>
              ))}
            </div>
          </fieldset>

          <div className="hm-field">
            <label htmlFor="bf-email">Where should we reply?</label>
            <input id="bf-email" className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@brand.com" autoComplete="email" required />
          </div>

          <button className="btn btn--lg btn--block" data-cta="home_brief_send">Send brief<Arrow /></button>
        </form>
      )}
    </div>
  )
}
