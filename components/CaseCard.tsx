// Case-study card: what industry it is, one big result, who it was for, one line on what happened.
// Only the public figures from data/cases.ts are shown.
import Link from 'next/link'
import { href } from '@/data/site'
import type { CaseStudy } from '@/data/cases'
import { Arrow, Icon } from './Icon'

const CATEGORY_ICON: Record<string, string> = { 'F & B': 'food', Beauty: 'beauty', Fashion: 'fashion', Gaming: 'gaming', Tech: 'tech', Lifestyle: 'lifestyle' }

export function CaseCard({ c, lang }: { c: CaseStudy; lang: string; wide?: boolean }) {
  const lead = c.stats[0]
  return (
    <article className="hm-case">
      <header className="hm-case__top">
        <span className="hm-case__cat"><Icon name={CATEGORY_ICON[c.category] || 'chart'} size={18} />{c.category === 'F & B' ? 'Food and beverage' : c.category}</span>
        {c.target ? <span className="hm-case__where">{c.target}</span> : null}
      </header>
      {lead ? <p className="hm-case__big"><b className="num">{lead.value}</b><span>{lead.label}</span></p> : null}
      <h3 className="hm-case__name"><Link href={href(lang, `/case-studies/${c.slug}`)} className="hm-case__link" data-cta="case_card_open" prefetch={false}>{c.client}</Link></h3>
      <p className="hm-case__sum">{c.summary}</p>
      <span className="tlink">Read the case<Arrow size={15} /></span>
    </article>
  )
}
