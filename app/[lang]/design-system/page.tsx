// /design-system — overview: what is fixed, how the system is used, the principles and the files.
// Page layouts are not part of the design system; they are built from it and can change.
import '@/design-system/components.css'
import '@/styles/ds-docs.css'
import { pageMeta } from '@/lib/seo'
import { COMPONENTS } from '@/design-system/docs.mjs'
import { DocFrame, DsIcon, Section, Rules, FactTable } from '@/components/ds/parts'
import { TOKEN_COUNT, rolePairs } from '@/lib/ds'

type P = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: P) {
  const { lang } = await params
  return pageMeta({ lang, path: '/design-system', title: 'Design System — Yellow + Navy Theme', description: 'The fixed tokens and components of the MegaEvolution theme. Page layouts are built from it and can change.', noindex: true })
}

export default async function DesignSystemOverview({ params }: P) {
  const { lang } = await params
  return (
    <DocFrame lang={lang} current="/design-system">
      <header className="doc-hero">
        <p className="ds-label">Design system · yellow + navy theme</p>
        <h1 className="ds-title">Navy speaks. Yellow points.</h1>
        <p className="ds-lede">{TOKEN_COUNT} tokens and {COMPONENTS.length} components. They are fixed. Page layouts are built from them and can change.</p>
        <div className="doc-row">
          <a className="ds-btn ds-btn--dark ds-btn--sm" href="/ds/tokens.css" download>tokens.css<DsIcon name="arrow" /></a>
          <a className="ds-btn ds-btn--outline ds-btn--sm" href="/ds/components.css" download>components.css</a>
          <a className="ds-btn ds-btn--outline ds-btn--sm" href="/ds/tokens.json" download>tokens.json</a>
          <a className="ds-btn ds-btn--text ds-btn--sm" href="/ds/standalone.html">Standalone test page</a>
        </div>
      </header>

      <Section id="fixed" title="What is fixed and what is not" lead="The design system is two files: the tokens and the components. Neither knows about any page. Everything else is layout, and layout is free to change.">
        <FactTable caption="Fixed and not fixed" head={['', 'What it covers', 'Can a page change it?']} rows={[
          [<span key="a" className="ds-badge ds-badge--solid">Fixed</span>, 'Tokens: colours, type sizes, spacing steps, corner radius, shadows, borders, motion, layers, opacity, icon sizes, media shapes, density', 'No. A page picks from them. A missing value is added to the system first.'],
          [<span key="b" className="ds-badge ds-badge--solid">Fixed</span>, `Components: the ${COMPONENTS.length} basic parts, with their sizes and every state`, 'No. A page composes them. It does not restyle them.'],
          [<span key="c" className="ds-badge ds-badge--solid">Fixed</span>, 'Voice: how buttons, errors and statuses are worded', 'No.'],
          [<span key="d" className="ds-badge ds-badge--icon">Guidance</span>, 'Layout: columns, section order, what sits beside what, how many cards in a row', 'Yes. Each page decides, using the spacing steps and breakpoints.'],
          [<span key="e" className="ds-badge ds-badge--icon">Guidance</span>, 'The example screens on these pages', 'Yes. They show the parts in use; they are not templates.'],
        ]} />
        <Rules items={[
          <>A page never writes a raw colour, size, radius or spacing value. It reads a token.</>,
          <>A page never names a component differently or gives it a new look. If a look is missing, it is added to the system and shown here first.</>,
          <>Anything on a page that is not a token or a component is layout: grid, order, alignment, width.</>,
        ]} />
      </Section>

      <Section id="plan" title="How it is used" lead="The system goes into the product once. New page layouts are then built on it and go live one at a time.">
        <ol className="doc-steps">
          <li className="ds-card"><p className="ds-label" /><h3 className="ds-card-title">Feed it in</h3><p className="ds-small">Load tokens.css and components.css, or build the typed theme object from tokens.json. Nothing on existing screens changes.</p></li>
          <li className="ds-card"><p className="ds-label" /><h3 className="ds-card-title">Build a layout</h3><p className="ds-small">Design a new page from the tokens and components only. Layout is the only thing decided per page.</p></li>
          <li className="ds-card"><p className="ds-label" /><h3 className="ds-card-title">Check it</h3><p className="ds-small">Run the checklist on the Guidance page: light, dark, phone, keyboard, no raw values.</p></li>
          <li className="ds-card"><p className="ds-label" /><h3 className="ds-card-title">Make it live</h3><p className="ds-small">Replace the old page with the new one. Repeat for the next page.</p></li>
        </ol>
        <Rules items={[
          <>Old and new pages can sit side by side: the system only styles classes that start with <code>ds-</code>.</>,
          <>The pages of the current revamp site are not the design system. They were its source and will be replaced page by page.</>,
        ]} />
      </Section>

      <Section id="principles" title="Principles" lead="Six rules that decide most questions.">
        <Rules items={[
          <><b>Navy is the ink.</b> Text, icons and dark buttons are navy on light, white on dark.</>,
          <><b>Yellow is the one accent.</b> It marks the main action and one highlighted block. It is a fill, never body text.</>,
          <><b>Fewer words, more pictures.</b> A short phrase with an icon beats a paragraph.</>,
          <><b>Pill controls, rounded boxes.</b> Buttons and chips are pills. Every box has the same 16px corner.</>,
          <><b>Flat by default.</b> Cards have a hairline, not a shadow. Shadows are only for things that float.</>,
          <><b>Calm motion.</b> A colour change, a 2px lift, a short fade. Nothing loops for attention.</>,
        ]} />
      </Section>

      <Section id="voice" title="Voice and copy" flag="Fixed" lead="How the product talks. These rules apply to every page, whatever its layout.">
        <FactTable caption="Copy rules" head={['Rule', 'Do', 'Do not']} rows={[
          ['Short and direct, sentence case', 'Find creators your customers watch', 'Discover The Best Creators For Your Brand!'],
          ['Buttons start with a verb', 'Book a call · Create campaign · Search creators', 'OK · Submit · Click here'],
          ['Errors say how to fix it', 'Enter a work email, like name@brand.com', 'Invalid input'],
          ['Empty states say what comes next', 'Create your first campaign to see it here', 'No data'],
          ['Fixed status words', 'Live · Draft · In review · Awaiting approval · Rejected · Paid · Overdue', 'Active · Pending · Failed · Done'],
          ['Upright text', 'One weight in a heading; underline only on links', 'Italics, or an underline for emphasis'],
          ['Plain punctuation', 'Full stops and commas', 'Exclamation marks, emoji'],
          ['Numbers', '120K · 1.2M · tabular figures in tables', '120,000 in a narrow cell'],
        ]} />
      </Section>

      <Section id="files" title="Files" lead="Everything lives in the design-system folder of the repository and is served under /ds for download.">
        <FactTable caption="Files" head={['File', 'What it is', 'Who uses it']} rows={[
          [<code key="1">tokens.css</code>, 'Every token as a CSS custom property, light and dark, with one comment per token', 'Developers'],
          [<code key="2">tokens.json</code>, 'The same tokens resolved for light, dark and compact, plus the brief’s role name', 'Developers, AI tools'],
          [<code key="3">components.css</code>, `The ${COMPONENTS.length} components (classes starting ds-). Needs tokens.css and nothing else`, 'Developers'],
          [<code key="4">docs.mjs</code>, 'For each component: purpose, measurements, rules and the HTML of every example', 'Developers, AI tools'],
          [<code key="5">standalone.html</code>, 'Every component drawn with the two CSS files alone. Proof that the system needs no page', 'Everyone'],
          [<code key="6">README.md</code>, 'How to use the system', 'Developers, AI tools'],
          [<code key="7">decisions.md</code>, 'Each decision and why', 'Everyone'],
          [<code key="8">manifest.json</code>, 'The list of files and components', 'Tools'],
        ]} />
        <Rules items={[
          <>Light mode is the default. Dark mode is <code>data-mode=&quot;dark&quot;</code> on the page or on any element.</>,
          <>Comfortable density is the default. Compact is <code>data-density=&quot;compact&quot;</code>.</>,
          <>After changing a source file run <code>node scripts/build-design-system.mjs</code>. These pages read the generated files, so they cannot drift from the code.</>,
        ]} />
      </Section>

      <Section id="names" title="Token names" lead="The theme brief names some roles differently from the code. The values are the same. tokens.json carries both names: the token, and the brief’s name as “role”.">
        <Rules items={[
          <><b>One trap:</b> the brief calls the navy button “primary” and the yellow one “accent”. In the code the yellow button is <code>.ds-btn</code> (the default) and the navy one is <code>.ds-btn--dark</code>.</>,
        ]} />
        <div className="doc-scroll">
          <table className="doc-spec">
            <caption className="ds-sr">Token names and the brief’s role names</caption>
            <thead><tr><th>Token in code</th><th>Role name in the brief</th></tr></thead>
            <tbody>{rolePairs().map(([token, role]) => <tr key={token}><td><code>{token}</code></td><td><code>{role}</code></td></tr>)}</tbody>
          </table>
        </div>
      </Section>
    </DocFrame>
  )
}
