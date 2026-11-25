// Sign-up in the new look. With ?mcn=<slug> (an MCN invite) it shows
// "Join {MCN} as my MCN", ticked by default. noindex.
import '@/styles/content.css'
import '@/styles/pg-app.css'
import { pageMeta } from '@/lib/seo'
import { RoadmapTag } from '@/components/ui'
import { Icon } from '@/components/Icon'
import { SignupForm } from '@/components/content/Auth'
import { PROOF } from '@/data/site'

type P = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: P) {
  const { lang } = await params
  return pageMeta({ lang, path: '/signup', title: 'Sign Up Free', description: 'Create a free MegaEvolution account as a brand, agency, creator or MCN.', noindex: true })
}

const GET = ['Save creators to lists and share them with your team', 'More audience breakdowns every day', 'Order creator packages and edited videos', 'One login for search, tools and orders']

export default async function SignupPage({ params }: P) {
  const { lang } = await params
  return (
    <section className="cv cv--navy cv--hero pa-auth" aria-label="Sign up">
      <div className="cv__in pa-auth__grid">
        <div className="pa-auth__copy">
          <div className="cv-head cv-head--solo">
            <div>
              <p className="cv-k">Free account <RoadmapTag status="dev" /></p>
              <h1>Sign up<span className="it">in under a minute.</span></h1>
            </div>
          </div>
          <div className="pa-auth__demo">
            <p className="cv-k">What you get</p>
            <h2>Free to start. Pay only when you order.</h2>
            <ul className="pa-ticks">{GET.map((g) => <li key={g}><Icon name="check" size={16} />{g}</li>)}</ul>
            <dl className="pa-auth__stats">
              <div><dd className="num">{PROOF.creators}</dd><dt>creators worked with</dt></div>
              <div><dd className="num">{PROOF.views}</dd><dt>views</dt></div>
            </dl>
            <p className="pa-auth__note">Mockup: submitting signs you in as the dummy account for the role you picked. Nothing is sent.</p>
          </div>
        </div>
        <div className="cv-panel cv-panel--white pa-auth__form ct-auth__form">
          <SignupForm lang={lang} />
        </div>
      </div>
    </section>
  )
}
