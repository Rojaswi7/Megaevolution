// Connect your AI on the canvas shell: navy hero with the chat demo, setup steps, a split
// (always asks you first | what it can do), the navy AI-native app teaser, FAQ.
import '@/styles/content.css'
import '@/styles/connect-ai.css'
import '@/styles/pg-product.css'
import { pageMeta } from '@/lib/seo'
import { Breadcrumbs, RoadmapTag, StickyCta } from '@/components/ui'
import { Canvas, CanvasSplit, CvHead } from '@/components/canvas'
import { Icon, Arrow } from '@/components/Icon'
import { WaitlistForm } from '@/components/forms'
import { CopyUrl } from '@/components/content/Interactive'
import { ChatDemo, SetupSteps } from '@/components/content/ConnectAi'
import FaqCards from '@/components/home/FaqCards'

type P = { params: Promise<{ lang: string }> }
const TITLE = 'Connect Your AI — Use MegaEvolution from Claude or ChatGPT'
const DESC = 'Add the MegaEvolution connector to Claude, ChatGPT, Cursor or Gemini. Search creators, check orders and draft replies by asking in plain words.'

export async function generateMetadata({ params }: P) {
  const { lang } = await params
  return pageMeta({ lang, path: '/connect-ai', title: TITLE, description: DESC })
}

const CAN = [
  ['search', 'Search creators', 'Same filters as the site: country, category, platform, followers, engagement.'],
  ['user', 'Open a creator', 'Overview, channels, audience and rates.'],
  ['bookmark', 'Build lists', 'Create, rename and add to saved lists.'],
  ['inbox', 'Follow orders', 'Status, drafts, deadlines and messages.'],
  ['pen', 'Draft messages', 'Write replies to creators and MCNs.'],
  ['card', 'Read billing', 'Payments, invoices and refunds.'],
]
const ASKS = ['Accepting an order', 'Publishing an MCN homepage', 'Sending a message, if you turn this on', 'Anything that spends money']
const FAQ = [
  { q: 'Is the connector free?', a: 'Yes. Connecting your AI is free. It works with the same account and plan you already use on MegaEvolution.' },
  { q: 'Can the AI spend money or accept orders by itself?', a: 'No. Accepting an order and publishing a homepage always wait for your approval on MegaEvolution. You can also require approval before any message is sent.' },
  { q: 'Which AI apps work?', a: 'Claude, ChatGPT, Cursor and Gemini, and any other app that supports MCP connectors.' },
  { q: 'What can the AI see?', a: 'Exactly what your account can see, in every organization you belong to — nothing more.' },
  { q: 'What is the connector URL?', a: 'https://api.megaevolution.io/mcp — paste it where your AI app asks for a custom connector or MCP server.' },
]

export default async function ConnectAi({ params }: P) {
  const { lang } = await params
  return (
    <>
      <Canvas tone="navy" className="cv--hero on-dark pg-hero" label="Connect your AI">
        <Breadcrumbs lang={lang} items={[{ name: 'Connect your AI', path: '/connect-ai' }]} />
        <div className="pg-hero__top">
          <div className="cv-head cv-head--solo">
            <div>
              <p className="cv-k pg-k">Connect your AI <span className="tag tag--accent">New</span> <RoadmapTag status="live" /></p>
              <h1>Run MegaEvolution<span className="it">from the chat you already use.</span></h1>
            </div>
          </div>
          <div className="cv-side">
            <h2>One connector.<span className="it">Every AI app.</span></h2>
            <p>Add it to Claude, ChatGPT, Cursor or Gemini. Then ask in plain words: find creators, check orders, draft replies.</p>
            <div className="cai-url pg-url">
              <span className="cai-url__k">Connector URL</span>
              <CopyUrl source="hero" />
            </div>
            <div className="cv-side__btns">
              <a className="btn" href="#connect" data-cta="connect_ai_hero_setup">Set it up in two minutes<Arrow /></a>
            </div>
          </div>
        </div>
        <div className="pg-cai-visual">
          <ChatDemo />
          <ul className="cai-works pg-works" aria-label="Works with">
            <li>Works with</li><li>Claude</li><li>ChatGPT</li><li>Cursor</li><li>Gemini</li><li>any MCP app</li>
          </ul>
        </div>
      </Canvas>

      <Canvas id="connect" label="Set it up">
        <CvHead eyebrow="Set it up" title="Four steps.|About two minutes.">Pick your AI app. The connector URL is the same everywhere.</CvHead>
        <SetupSteps />
      </Canvas>

      <CanvasSplit>
        <Canvas tone="navy" className="on-dark" label="Always asks you first">
          <CvHead eyebrow="Your approval" title="It always asks|you first." />
          <ul className="pg-asks">{ASKS.map((a) => <li key={a}><span><Icon name="lock" size={15} /></span>{a}</li>)}</ul>
          <p className="pg-split__p">The connector acts as you. It sees only what your account sees, and important actions wait for your approval on MegaEvolution.</p>
        </Canvas>
        <Canvas label="What it can do">
          <p className="cv-k">What it can do</p>
          <ul className="pg-can">{CAN.map(([i, t, d]) => <li key={t}><span><Icon name={i} size={18} /></span><div><b>{t}</b><small>{d}</small></div></li>)}</ul>
        </Canvas>
      </CanvasSplit>

      <Canvas tone="navy" id="app" className="on-dark" label="Coming next">
        <CvHead eyebrow="Coming next" title="An AI manager for creators.|A dashboard you run by chat.">Join the waitlist and we’ll invite you to the first version. <RoadmapTag status="planned" /></CvHead>
        <div className="pg-app">
          <div className="pg-app__two">
            <div><Icon name="user" size={20} /><b>For creators</b><small>Answers brand requests, keeps your rates current and chases approvals.</small></div>
            <div><Icon name="building" size={20} /><b>For brands</b><small>Ask for a campaign, get a shortlist, approve drafts and read the report in one chat.</small></div>
          </div>
          <div className="cv-panel cv-panel--white pg-app__form"><WaitlistForm source="ai_native_app" /></div>
        </div>
      </Canvas>

      <Canvas label="FAQ">
        <FaqCards lang={lang} items={FAQ} title="Before you|connect." />
      </Canvas>
      <StickyCta lang={lang} to="#connect" cta="connect_ai" label="Connect your AI" />
    </>
  )
}
