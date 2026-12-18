// /design-system/guidance — NOT fixed. Advice for laying out a new page with the system, the steps
// to build one, the checklist before it goes live, and two example screens.
import '@/design-system/components.css'
import '@/styles/ds-docs.css'
import { pageMeta } from '@/lib/seo'
import { DocFrame, DsIcon, Section, Sub, Rules, SpecTable, FactTable } from '@/components/ds/parts'

type P = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: P) {
  const { lang } = await params
  return pageMeta({ lang, path: '/design-system/guidance', title: 'Guidance — Design System', description: 'How to lay out and build a new page with the MegaEvolution design system, and the checklist before it goes live.', noindex: true })
}

export default async function DesignSystemGuidance({ params }: P) {
  const { lang } = await params
  return (
    <DocFrame lang={lang} current="/design-system/guidance">
      <header className="doc-hero">
        <p className="ds-label">Design system · guidance</p>
        <h1 className="ds-title">Layouts are yours.</h1>
        <p className="ds-lede">This page is advice, not rules. The tokens and components are fixed; how a page arranges them is decided per page.</p>
      </header>

      <Section id="layout" flag="Guidance" title="Layout" lead="Only three layout values are fixed: the widest the content gets, the side padding, and where the screen sizes change. Everything else is a starting point.">
        <Sub>Fixed</Sub>
        <SpecTable rows={[['--max', ' '], ['--gutter', ' '], ['--bp-tablet', ' '], ['--bp-desktop', ' '], ['--bp-wide', ' ']]} caption="Fixed layout tokens" sample={false} />
        <Rules items={[
          <>The class <code>ds-container</code> centres content at <code>--max</code> with <code>--gutter</code> on each side.</>,
          <>CSS media queries cannot read variables, so write the breakpoint numbers themselves: 641px, 1021px, 1281px.</>,
        ]} />
        <Sub>Suggested grid</Sub>
        <FactTable caption="Suggested grid" head={['Screen', 'Width', 'Columns', 'Gap between columns', 'Side padding']} rows={[
          ['Phone', 'up to 640px', '4', '16px', '16px'],
          ['Tablet', '641 to 1020px', '8', '16px', '4% of the width'],
          ['Desktop', '1021 to 1280px', '12', '24px', '40px'],
          ['Wide', 'over 1280px', '12', '24px', 'Content stays 1280px wide'],
        ]} />
        <Sub>Starting points</Sub>
        <Rules items={[
          <>One idea per section: one short line, one visual, one button.</>,
          <>Open every section with the section heading component, in the same form down the page.</>,
          <>Separate sections with space (<code>--sec-gap</code> on landing pages, 32 to 48px on work pages), not with lines or boxes.</>,
          <>Card grids usually run 3 across on desktop, 2 on tablet and 1 on phone.</>,
          <>A work page usually has a filter or navigation panel of about 240px beside the main column, and uses compact density.</>,
          <>At most one navy block and one yellow block on a page.</>,
          <>Body text stops at 72 characters, whatever the column width.</>,
        ]} />
      </Section>

      <Section id="recipe" flag="Guidance" title="Building a page" lead="The same steps for every new layout, so each page that goes live is built the same way.">
        <FactTable caption="Steps to build a page" head={['Step', 'What to do', 'Uses']} rows={[
          ['1. Frame', 'Decide landing (comfortable) or work page (compact). Wrap the content in the container.', 'ds-container, data-density'],
          ['2. Sections', 'List the sections. Give each one idea and a section heading.', 'ds-sechead, --sec-gap'],
          ['3. Content', 'Fill each section from the components. If nothing fits, stop and add the part to the system first.', 'The 21 components'],
          ['4. Spacing', 'Set gaps with the spacing steps only. Use the parent’s gap, not margins.', '--space-*'],
          ['5. States', 'Give every list a loading and an empty state, and every form its errors.', 'Loading, empty state, alert, field error'],
          ['6. Small screens', 'Check 360, 768 and 1280px. Tables scroll sideways; grids drop columns.', 'Breakpoints'],
          ['7. Both modes', 'Switch to dark. Nothing should need a dark-only fix.', 'data-mode'],
          ['8. Checklist', 'Run the checklist below, then make the page live.', ''],
        ]} />
      </Section>

      <Section id="checklist" flag="Guidance" title="Checklist before a page goes live" lead="A page is ready when every line is true.">
        <Sub>Uses the system</Sub>
        <Rules kind="do" items={[
          'No raw colour, font size, radius, shadow or spacing value in the page’s styles.',
          'Every button, field, card, badge and table is a system component, unchanged.',
          'Only the thirteen type styles are used, and headings run h1, h2, h3 in order.',
          'One primary (yellow) button per view.',
        ]} />
        <Sub>Works for everyone</Sub>
        <Rules kind="do" items={[
          'Looks right in light and in dark.',
          'Looks right at 360, 768 and 1280px wide, with no sideways scroll of the page.',
          'Every control can be reached and used with the keyboard, and the focus ring is visible.',
          'Every image has alt text, every icon-only button has a label, every field has a label.',
          'Nothing important is shown by colour alone.',
          'Motion stops when the device asks for reduced motion.',
        ]} />
        <Sub>Reads well</Sub>
        <Rules kind="do" items={[
          'Buttons start with a verb. Errors say how to fix the problem.',
          'Status uses the fixed words: Live, Draft, In review, Awaiting approval, Rejected, Paid, Overdue.',
          'Every list has a loading state and an empty state.',
          'Sample data is clearly sample data.',
        ]} />
      </Section>

      <Section id="examples" flag="Guidance" title="Examples" lead="Two sample screens built only from the tokens and components. They show the parts in use; they are not templates. Names and numbers are made up.">
        <Sub>Landing section · comfortable</Sub>
        <div className="doc-eg">
          <div className="doc-eg__hero">
            <p className="ds-label">Creator marketing · 11 markets</p>
            <h3 className="ds-section">Find creators your customers watch.</h3>
            <p className="ds-lede">Local creators. Rates up front.</p>
            <button type="button" className="ds-btn ds-btn--lg">Search creators<DsIcon name="arrow" /></button>
          </div>
          <div className="doc-eg__cards">
            <article className="ds-card"><DsIcon name="search" size={24} /><h4 className="ds-card-title">Find creators yourself</h4><p className="ds-small">Search. Compare. Book.</p></article>
            <article className="ds-card"><DsIcon name="users" size={24} /><h4 className="ds-card-title">Let our team run it</h4><p className="ds-small">One manager. Every market.</p></article>
            <article className="ds-card"><DsIcon name="film" size={24} /><h4 className="ds-card-title">Get videos edited</h4><p className="ds-small">Raw footage in. Posts out.</p></article>
          </div>
          <div className="ds-card ds-card--accent doc-eg__cta"><span className="ds-card-title-lg">Start with one market.</span><button type="button" className="ds-btn ds-btn--dark">Book a call</button></div>
        </div>

        <Sub>Work page · compact</Sub>
        <div className="doc-work" data-density="compact">
          <form className="ds-card doc-work__form" aria-label="Sample filters">
            <div className="ds-field"><label className="ds-field__label" htmlFor="eg-search">Search</label><input id="eg-search" className="ds-input" placeholder="Campaign name" /></div>
            <div className="ds-field"><span className="ds-field__label" id="eg-status">Status</span><button type="button" className="ds-select" aria-labelledby="eg-status">All statuses<DsIcon name="chevron" /></button></div>
            <label className="ds-opt"><input type="checkbox" defaultChecked /><span className="ds-opt__box"><DsIcon name="check" size={14} /></span>Only my campaigns</label>
            <button type="button" className="ds-btn ds-btn--sm">Apply filters</button>
          </form>
          <div className="doc-work__form">
            <div className="ds-tabs" role="tablist" aria-label="Sample campaign views">
              <button type="button" role="tab" aria-selected="true">All</button>
              <button type="button" role="tab" aria-selected="false">Live</button>
              <button type="button" role="tab" aria-selected="false">Drafts</button>
            </div>
            <div className="ds-tablewrap">
              <table className="ds-table">
                <caption className="ds-sr">Sample campaigns</caption>
                <thead><tr><th scope="col">Campaign</th><th scope="col">Market</th><th scope="col">Status</th><th scope="col" className="is-num">Creators</th><th scope="col" className="is-num">Views</th></tr></thead>
                <tbody>
                  <tr><td><b>Sample launch</b></td><td>Vietnam</td><td><span className="ds-badge ds-badge--ok">Live</span></td><td className="is-num">12</td><td className="is-num">120K</td></tr>
                  <tr><td><b>Sample promo</b></td><td>Japan</td><td><span className="ds-badge ds-badge--warn">Awaiting approval</span></td><td className="is-num">8</td><td className="is-num">84K</td></tr>
                  <tr><td><b>Sample season</b></td><td>Korea</td><td><span className="ds-badge ds-badge--info">In review</span></td><td className="is-num">5</td><td className="is-num">0</td></tr>
                  <tr><td><b>Sample retro</b></td><td>Philippines</td><td><span className="ds-badge ds-badge--bad">Overdue</span></td><td className="is-num">3</td><td className="is-num">41K</td></tr>
                  <tr><td><b>Sample idea</b></td><td>Thailand</td><td><span className="ds-badge">Draft</span></td><td className="is-num">0</td><td className="is-num">0</td></tr>
                </tbody>
              </table>
            </div>
            <nav aria-label="Pagination"><ul className="ds-pages"><li><button type="button" disabled>Previous</button></li><li><a href="#examples" aria-current="page" aria-label="Page 1">1</a></li><li><a href="#examples" aria-label="Page 2">2</a></li><li><button type="button">Next</button></li></ul></nav>
          </div>
        </div>
      </Section>
    </DocFrame>
  )
}
