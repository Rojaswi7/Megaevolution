// Case tile for navy canvases, as in the reviewed Pattern A v2 page: the headline number on top,
// labelled chips, the client goal, what they achieved and, when the client allowed it, their words.
import Link from 'next/link'
import { href } from '@/data/site'
import type { CaseStudy } from '@/data/cases'

export default function ProofCase({ c, lang, tone = 'navy' }: { c: CaseStudy; lang: string; tone?: 'navy' | 'lime' | 'deep' }) {
  const [lead, ...rest] = c.stats
  const [head, tail] = c.title.includes(': ') ? c.title.split(': ') : [c.title, '']
  return (
    <article className={`pp-case pp-case--${tone}`}>
      {lead ? <div className="pp-case__top"><b className="num">{lead.value}</b><span>{lead.label}</span></div> : null}
      <div className="pp-case__body">
        <span className="pp-case__no">Case {c.no}</span>
        <dl className="pp-case__chips">
          {c.category ? <div><dt>Category</dt><dd>{c.category}</dd></div> : null}
          {c.origin ? <div><dt>Brand from</dt><dd>{c.origin}</dd></div> : null}
          {c.target ? <div><dt>Target market</dt><dd>{c.target}</dd></div> : null}
        </dl>
        <h3><Link href={href(lang, `/case-studies/${c.slug}`)} className="pp-case__link" data-cta="case_tile_open" prefetch={false}>{tail || head}</Link></h3>
        {c.goal ? <div className="pp-case__part"><p className="pp-case__k">Client goal</p><p>{c.goal}</p></div> : null}
        {rest.length ? (
          <div className="pp-case__part">
            <p className="pp-case__k">What they achieved</p>
            <ul className="pp-case__stats">{rest.slice(0, 4).map((s) => <li key={s.label}><b className="num">{s.value}</b><span>{s.label}</span></li>)}</ul>
          </div>
        ) : null}
        {c.feedback ? <blockquote className="pp-case__quote"><p className="pp-case__k">Their feedback</p><q>{c.feedback}</q>{c.feedbackBy ? <cite>{c.feedbackBy}, {c.client}</cite> : null}</blockquote> : null}
      </div>
    </article>
  )
}
