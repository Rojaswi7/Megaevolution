'use client'
// Tools on the home page: one tool at a time — a short line, one picture, one button.
// All five tools are in the HTML as tabs; picking one swaps the copy and the picture.
import Link from 'next/link'
import { useState } from 'react'
import { href } from '@/data/site'
import { TOOLS } from '@/data/tools'
import { Icon, Arrow, PlatformIcon } from '../Icon'
import { track } from '@/lib/track'

const ICONS = ['list', 'chart', 'film', 'bag', 'pen']

// One small sample picture per tool. Sample data only.
function Visual({ slug }: { slug: string }) {
  if (slug === 'ai-listup') {
    return (
      <>
        <p className="hm-vis__ask">“Vietnamese beauty creators, 100K+”</p>
        <ul className="hm-vis__rows">
          {[['minh.beauty', '250K'], ['linh.glow', '3.1M'], ['thao.skincare', '120K']].map(([h, f], i) => (
            <li key={h}><span className={`av tone-${[3, 2, 7][i]}`}>{h[0].toUpperCase()}</span><b>@{h}</b><small>{f}</small><em><Icon name="check" size={13} />Checked</em></li>
          ))}
        </ul>
      </>
    )
  }
  if (slug === 'performance-report') {
    return (
      <>
        <div className="hm-vis__kpis"><div><b>1.9M</b><span>views</span></div><div><b>6.1%</b><span>engagement</span></div><div><b>12</b><span>posts</span></div></div>
        <div className="hm-vis__bars" role="img" aria-label="Sample chart: views per platform">
          {[['TikTok', 86], ['Instagram', 58], ['YouTube', 41]].map(([p, w]) => <div key={p}><span><PlatformIcon name={String(p)} size={14} />{p}</span><i style={{ width: `${w}%` }} /></div>)}
        </div>
      </>
    )
  }
  if (slug === 'ai-video-edit') {
    return (
      <>
        <p className="hm-vis__ask">Storyboard</p>
        <div className="hm-vis__frames">{['Hook', 'Problem', 'Demo', 'Proof', 'CTA'].map((s, i) => <div key={s}><small>0{i + 1}</small><b>{s}</b></div>)}</div>
      </>
    )
  }
  if (slug === 'commerce-data') {
    return (
      <>
        <p className="hm-vis__ask">TikTok Shop sales per creator</p>
        <ul className="hm-vis__rows hm-vis__rows--locked" aria-hidden="true">
          {[['@•••••••', '₫•••M'], ['@•••••', '₱•••K'], ['@••••••••', '₫••M']].map((r, i) => <li key={i}><span className="av tone-2"><Icon name="lock" size={13} /></span><b>{r[0]}</b><small>GMV</small><em>{r[1]}</em></li>)}
        </ul>
      </>
    )
  }
  return (
    <>
      <p className="hm-vis__ask">Hook ideas · Beauty</p>
      <ul className="hm-vis__hooks"><li>“I stopped buying toner. Here’s why.”</li><li>“Three things I’d buy again, one I wouldn’t.”</li><li>“My skin at 7am, no filter.”</li></ul>
    </>
  )
}

export default function ToolsShowcase({ lang }: { lang: string }) {
  const [on, setOn] = useState(0)
  const t = TOOLS[on]
  const pick = (i: number) => { setOn(i); track('cta_click', { cta: 'home_tool_tab', tool: TOOLS[i].slug }) }
  return (
    <div className="hm-tools">
      <div className="hm-tools__tabs scroller" role="group" aria-label="Tools">
        {TOOLS.map((x, i) => (
          <button key={x.slug} className="chip" aria-pressed={i === on} onClick={() => pick(i)}>
            <Icon name={ICONS[i]} size={15} />{x.name}
          </button>
        ))}
      </div>
      <div className="hm-tools__body">
        <div className="hm-tools__copy">
          <h3 className="hm-tools__name">{t.name}{t.comingSoon ? <span className="tag">Soon</span> : null}</h3>
          <p className="lede">{t.job}</p>
          <Link className="btn btn--lg" href={href(lang, '/tools/' + t.slug)} data-cta={'home_tool_open_' + t.slug} prefetch={false}>{t.comingSoon ? 'Join waitlist' : 'Try ' + t.name}<Arrow size={15} /></Link>
        </div>
        <div key={t.slug} className="hm-vis" aria-label={`Sample: ${t.name}`}><Visual slug={t.slug} /></div>
      </div>
    </div>
  )
}
