// /design-system/components — every component: what it is for, its measurements, every state,
// the exact HTML, and the rules. All of it is drawn from design-system/docs.mjs.
import '@/design-system/components.css'
import '@/styles/ds-docs.css'
import { pageMeta } from '@/lib/seo'
import { COMPONENTS as DOCS } from '@/design-system/docs.mjs'
import { DocFrame, DemoBlock, Rules, FactTable } from '@/components/ds/parts'

type P = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: P) {
  const { lang } = await params
  return pageMeta({ lang, path: '/design-system/components', title: 'Components — Design System', description: 'Every basic component of the MegaEvolution theme with measurements, states, code and rules.', noindex: true })
}

export default async function DesignSystemComponents({ params }: P) {
  const { lang } = await params
  return (
    <DocFrame lang={lang} current="/design-system/components">
      <header className="doc-hero">
        <p className="ds-label">Design system · components</p>
        <h1 className="ds-title">{DOCS.length} components.</h1>
        <p className="ds-lede">Each one with its measurements, every state, the code and the rules.</p>
      </header>

      <section className="doc-sec" aria-labelledby="states-h">
        <header>
          <span className="ds-badge ds-badge--solid doc-flag">Fixed</span>
          <h2 className="ds-head" id="states-h">States every interactive part has</h2>
          <p className="ds-body">The same states, drawn the same way on every component.</p>
        </header>
        <FactTable caption="States" head={['State', 'What changes', 'How it is set']} rows={[
          ['Rest', 'The default look', 'Nothing'],
          ['Hover', 'The fill goes one step darker, or the outline turns to the text colour, in 120ms', 'The browser (:hover)'],
          ['Pressed', 'The fill goes one more step darker', 'The browser (:active)'],
          ['Focus', 'A 2px ring in --focus-ring, 2px away from the control. Keyboard only', 'The browser (:focus-visible)'],
          ['Disabled', '--fill-disabled fill and --text-disabled label. Not clickable', 'The disabled attribute'],
          ['Loading', 'A spinner before the label; the label stays. Not clickable', 'The class is-loading and aria-busy'],
          ['Error', 'A 1.5px --border-danger outline plus a message that says how to fix it', 'aria-invalid, or the class is-error'],
          ['Selected', '--surface-selected fill, or the inverse fill on chips and page numbers', 'aria-pressed, aria-selected, aria-current, or is-selected'],
        ]} />
        <Rules items={[
          <>In the examples below, <code>is-hover</code>, <code>is-pressed</code> and <code>is-focus</code> only hold a state still so it can be seen. Product code does not use them.</>,
          <>Every example shows its code. The code is what drew the example.</>,
        ]} />
      </section>

      {DOCS.map((c, i) => (
        <section className="doc-comp" id={c.id} key={c.id} aria-labelledby={`${c.id}-h`}>
          <header>
            <p className="ds-label">Component {i + 1} of {DOCS.length}</p>
            <h2 className="ds-head" id={`${c.id}-h`}>{c.name}</h2>
            <p className="ds-body">{c.summary}</p>
          </header>
          <FactTable caption={`${c.name}: when to use`} head={['When', 'What']} rows={[['Use it for', c.use], ['Do not use it for', c.avoid]]} />
          {c.demos.map((d) => <DemoBlock key={d.title} demo={d} />)}
          <h3 className="ds-card-title doc-sub">Measurements</h3>
          <FactTable caption={`${c.name}: measurements`} head={['Part', 'Value']} rows={c.spec} />
          <div className="doc-two">
            <div><h3 className="ds-card-title">Do</h3><Rules kind="do" items={c.dos} /></div>
            <div><h3 className="ds-card-title">Do not</h3><Rules kind="dont" items={c.donts} /></div>
          </div>
          <h3 className="ds-card-title doc-sub">Accessibility</h3>
          <Rules items={c.a11y} />
        </section>
      ))}
    </DocFrame>
  )
}
