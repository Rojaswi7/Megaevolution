// Testimonials: three client quotes, set in the normal sans so they are easy to read.
import Link from 'next/link'
import { href } from '@/data/site'
import { TESTIMONIALS } from '@/data/testimonials'
import { Arrow } from '../Icon'

export default function Testimonials({ lang }: { lang: string }) {
  return (
    <ul className="hm-quotes">
      {TESTIMONIALS.map((t) => (
        <li key={t.brand} className="hm-quote">
          <blockquote>“{t.quote}”</blockquote>
          <p className="hm-quote__who"><span className="hm-quote__av" aria-hidden="true">{t.initial}</span><span><b>{t.brand}</b><small>{t.role} · {t.category}</small></span></p>
          {t.caseSlug ? <Link className="tlink" href={href(lang, `/case-studies/${t.caseSlug}`)} data-cta="testimonial_case" prefetch={false}>Read the case<Arrow size={15} /></Link> : null}
        </li>
      ))}
    </ul>
  )
}
