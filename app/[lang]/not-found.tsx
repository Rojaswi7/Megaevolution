// 404 with search. Rendered inside the locale layout, so header, footer and ⌘K all work.
import Link from 'next/link'
import '@/styles/pg-app.css'
import { HeroSearch } from '@/components/CreatorExplorer'
import { Arrow } from '@/components/Icon'

export const metadata = { title: 'Page not found | MegaEvolution', robots: { index: false, follow: true } }

export default function NotFound() {
  const links: [string, string][] = [['Search creators', '/creators'], ['Agency', '/about-agency'], ['Video Editing Studio', '/video-editing'], ['Tools & plans', '/tools'], ['Markets', '/markets'], ['Help center', '/help']]
  return (
    <section className="cv cv--navy cv--hero pa-nf" aria-label="Page not found">
      <div className="cv__in">
        <div className="cv-head">
          <div>
            <p className="cv-k">Error 404</p>
            <h1>That page isn’t here.<span className="it">A creator probably is.</span></h1>
          </div>
          <p className="cv-head__note">The link may be old or mistyped. Search for a creator, or pick one of the pages below.</p>
        </div>
        <div className="cv-panel cv-panel--white pa-nf__search"><HeroSearch lang="en" action="navigate" /></div>
        <ul className="nf__links pa-nf__links">
          {links.map(([t, to]) => <li key={to}><Link className="tlink" href={to} data-cta="404_link" prefetch={false}>{t}<Arrow size={15} /></Link></li>)}
        </ul>
      </div>
    </section>
  )
}
