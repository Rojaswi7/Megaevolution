// Login in the new look. Lists every dummy account as a one-click card so each role's
// flow can be walked with dummy data. noindex.
import '@/styles/content.css'
import '@/styles/pg-app.css'
import { pageMeta } from '@/lib/seo'
import { RoadmapTag } from '@/components/ui'
import { DemoAccounts, LoginForm } from '@/components/content/Auth'

type P = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: P) {
  const { lang } = await params
  return pageMeta({ lang, path: '/login', title: 'Log In', description: 'Log in to MegaEvolution. In this mockup, pick a dummy account for any role: brand, agency, creator, MCN or editor.', noindex: true })
}

export default async function LoginPage({ params }: P) {
  const { lang } = await params
  return (
    <section className="cv cv--navy cv--hero pa-auth" aria-label="Log in">
      <div className="cv__in pa-auth__grid">
        <div className="pa-auth__copy">
          <div className="cv-head cv-head--solo">
            <div>
              <p className="cv-k">Welcome back <RoadmapTag status="dev" /></p>
              <h1>Log in<span className="it">to your workspace.</span></h1>
            </div>
          </div>
          <div className="pa-auth__demo" aria-labelledby="demo-h">
            <p className="cv-k">Mockup · dummy accounts</p>
            <h2 id="demo-h">One click signs you in as any role.</h2>
            <p>Nothing is checked against a server. The account stays in this browser until you log out.</p>
            <DemoAccounts lang={lang} />
          </div>
        </div>
        <div className="cv-panel cv-panel--white pa-auth__form ct-auth__form">
          <LoginForm lang={lang} />
        </div>
      </div>
    </section>
  )
}
