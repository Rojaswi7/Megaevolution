// /design-system — the fixed design system: every token with its technical name and value, and every
// basic component in every state. Values are read from design-system/tokens.json, which is built from
// styles/tokens.css (node scripts/build-tokens-json.mjs), so this page cannot drift from the code.
import '@/styles/ds.css'
import { pageMeta } from '@/lib/seo'
import { TLink } from '@/components/ui'
import { Icon, Arrow } from '@/components/Icon'
import DsShell from '@/components/ds/DsShell'
import { Section, Rules, State, ColourTable, Palette, SpecTable, type ColourRow, type SpecRow } from '@/components/ds/parts'
import { TOKEN_COUNT, tokenValue, compactValue } from '@/lib/ds'

type P = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: P) {
  const { lang } = await params
  return pageMeta({ lang, path: '/design-system', title: 'Design System — Yellow + Navy Theme', description: 'Every colour, size, spacing step and basic component of the MegaEvolution theme, with its technical name and value, in light and dark.', noindex: true })
}

const SECTIONS = [
  ['overview', 'Overview'], ['colors', 'Colors'], ['typography', 'Typography'], ['spacing', 'Spacing'], ['radius', 'Corner radius'],
  ['shadows', 'Shadows'], ['border', 'Border'], ['duration', 'Duration'], ['easing', 'Easing'], ['layer', 'Layer'], ['opacity', 'Opacity'],
  ['layout', 'Layout'], ['icon', 'Icon'], ['density', 'Density'], ['components', 'Components'], ['examples', 'Examples'], ['assets', 'Assets'],
] as const

const SURFACES: ColourRow[] = [
  ['--bg', 'The page background'],
  ['--surface', 'Cards, panels, forms, table bodies'],
  ['--surface-raised', 'Tinted blocks, table heads, resting chips, tab rails'],
  ['--surface-sunken', 'Wells, tracks, the switch rail'],
  ['--surface-hover', 'Hovered row, menu item or quiet button'],
  ['--surface-selected', 'Selected row, card or menu item'],
  ['--accent-soft', 'A softly highlighted panel'],
  ['--accent', 'The yellow block and the primary button'],
  ['--highlight-bg', 'The navy block. One per page at most'],
  ['--highlight-bg-2', 'A raised area inside the navy block'],
  ['--surface-inverse', 'Tooltips and toasts'],
  ['--scrim', 'The veil behind a modal'],
]
const TEXTS: ColourRow[] = [
  ['--text', 'Headings and main text', '--bg', 4.5],
  ['--text-muted', 'Body copy', '--bg', 4.5],
  ['--text-subtle', 'Captions, labels, meta', '--surface-raised', 4.5],
  ['--text-placeholder', 'Placeholder inside a field', '--input-bg', 4.5],
  ['--text-disabled', 'Disabled labels. Exempt from the contrast rule', '--bg'],
  ['--text-link', 'Links: text colour plus an underline', '--bg', 4.5],
  ['--accent-text', 'Yellow as text. The only yellow allowed as text', '--bg', 4.5],
  ['--on-accent', 'Text on yellow', '--accent', 4.5],
  ['--btn-secondary-text', 'Text on the dark button', '--btn-secondary-bg', 4.5],
  ['--text-on-inverse', 'Text in tooltips and toasts', '--surface-inverse', 4.5],
  ['--on-danger', 'Text on the danger button', '--fill-danger', 4.5],
]
const BORDERS: ColourRow[] = [
  ['--border', 'Hairlines: card outlines, dividers, table lines. Decorative', '--bg'],
  ['--border-strong', 'Outline buttons and decorative outlines', '--bg'],
  ['--input-border', 'Outline of fields, checkboxes, radios and switches', '--input-bg', 3],
  ['--border-emphasis', 'Selected card, active outline', '--bg', 3],
  ['--border-danger', 'Field with an error', '--bg', 3],
  ['--focus-ring', 'Keyboard focus ring', '--bg', 3],
]
const FILLS: ColourRow[] = [
  ['--btn-primary-bg', 'Primary button (yellow)', '--bg'],
  ['--btn-primary-hover', 'Primary button, hover'],
  ['--btn-primary-pressed', 'Primary button, pressed'],
  ['--btn-secondary-bg', 'Dark button (navy on light, white on dark)', '--bg', 3],
  ['--btn-secondary-hover', 'Dark button, hover'],
  ['--btn-secondary-pressed', 'Dark button, pressed'],
  ['--fill-danger', 'Destructive button', '--bg', 3],
  ['--fill-danger-hover', 'Destructive button, hover and pressed'],
  ['--fill-disabled', 'Any disabled button or control'],
  ['--input-bg', 'Field fill'],
]
const STATUS: ColourRow[] = [
  ['--ok', 'Success: dot and icon', '--ok-bg', 3], ['--ok-bg', 'Success: soft fill'], ['--ok-ink', 'Success: text on the soft fill', '--ok-bg', 4.5],
  ['--warn', 'Warning: dot and icon', '--warn-bg', 3], ['--warn-bg', 'Warning: soft fill'], ['--warn-ink', 'Warning: text on the soft fill', '--warn-bg', 4.5],
  ['--bad', 'Danger: dot, icon, error text', '--bad-bg', 3], ['--bad-bg', 'Danger: soft fill'], ['--bad-ink', 'Danger: text on the soft fill', '--bad-bg', 4.5],
  ['--info', 'Info: dot and icon', '--info-bg', 3], ['--info-bg', 'Info: soft fill'], ['--info-ink', 'Info: text on the soft fill', '--info-bg', 4.5],
  ['--neutral', 'Neutral: dot', '--neutral-bg', 3], ['--neutral-bg', 'Neutral: soft fill'], ['--neutral-ink', 'Neutral: text on the soft fill', '--neutral-bg', 4.5],
]

// name, token, line height, weight, letter spacing, use
const TYPE: readonly (readonly [string, string, string, string, string, string])[] = [
  ['title', '--fs-title', '1.04', '600', '-0.04em', 'Page title (h1). One per page'],
  ['section', '--fs-section', '1.15', '600', '-0.025em', 'Section title (h2)'],
  ['head', '--fs-head', '1.2', '600', '-0.02em', 'Large heading inside a section'],
  ['head-sm', '--fs-head-sm', '1.25', '600', '-0.02em', 'Small heading, big figure'],
  ['card-lg', '--fs-card-lg', '1.3', '600', '-0.015em', 'Large card title, modal title'],
  ['card', '--fs-card', '1.3', '600', '-0.015em', 'Card title (h3)'],
  ['lede', '--fs-lede', '1.55', '400', '0', 'Lead paragraph under a title'],
  ['body', '--fs-body', '1.6', '400', '0', 'Body copy, default and large buttons'],
  ['small', '--fs-small', '1.5', '400', '0', 'Secondary copy, table cells, fields'],
  ['note', '--fs-note', '1.45', '400', '0', 'Helper text, chips, small buttons'],
  ['caption', '--fs-caption', '1.4', '400', '0', 'Captions, meta, badges'],
  ['label', '--fs-label', '1.3', '600', '0.14em', 'Small caps label (eyebrow), table heads'],
  ['micro', '--fs-micro', '1.2', '600', '0.05em', 'Badges on media only'],
]

const SPACE_STEPS = ['--space-2', '--space-4', '--space-6', '--space-8', '--space-10', '--space-12', '--space-14', '--space-16', '--space-20', '--space-24', '--space-28', '--space-32', '--space-40', '--space-48', '--space-56', '--space-64', '--space-80', '--space-96', '--space-112', '--space-144']
const bar = (token: string) => <i className="ds-bar" style={{ width: `min(var(${token}), 100%)` }} />
const SPACE: SpecRow[] = SPACE_STEPS.map((t) => [t, bar(t), ' '])
const SPACE_ROLES: SpecRow[] = [
  ['--sec-gap', bar('--sec-gap')], ['--hdr-gap', bar('--hdr-gap')], ['--card-pad', bar('--card-pad')], ['--stack', bar('--stack')],
  ['--page-top', bar('--page-top'), 'Breadcrumbs to the page header'], ['--title-gap', bar('--title-gap'), 'Small label to the title under it'],
  ['--gutter', bar('--gutter'), 'Page side padding: 16px on phones up to 40px on desktop'],
]
const RADII: SpecRow[] = ['--r-hair', '--r-xs', '--r-control', '--r-box', '--r-pill'].map((t) => [t, <i key={t} className="ds-rad" style={{ borderRadius: `var(${t})` }} />])
const SHADOWS = [['--shadow-card', 'Level 1'], ['--shadow-raised', 'Level 2'], ['--shadow-toast', 'Level 3'], ['--shadow-modal', 'Level 4']] as const
const BORDER_W: SpecRow[] = ['--bw-hair', '--bw-control', '--bw-focus'].map((t) => [t, <i key={t} className="ds-line" style={{ borderTopWidth: `var(${t})` }} />])
const DURATIONS: SpecRow[] = ['--dur-fast', '--dur-base', '--dur-slow'].map((t) => [t, <span key={t} className="ds-track"><i className="ds-move" style={{ animationDuration: `calc(var(${t}) * 4)`, animationTimingFunction: 'var(--ease-standard)' }} /></span>])
const EASINGS: SpecRow[] = ['--ease-standard', '--ease-enter', '--ease-exit'].map((t) => [t, <span key={t} className="ds-track"><i className="ds-move" style={{ animationTimingFunction: `var(${t})` }} /></span>])
const LAYERS: SpecRow[] = ['--z-base', '--z-raised', '--z-sticky', '--z-dropdown', '--z-overlay', '--z-modal', '--z-toast', '--z-tooltip'].map((t) => [t, ' '])
const OPACITY: SpecRow[] = ['--op-disabled', '--op-subtle', '--op-scrim'].map((t) => [t, <i key={t} className="ds-chip" style={{ background: 'var(--text)', opacity: `var(${t})` }} />])
const ICONS: SpecRow[] = [['--icon-sm', 16], ['--icon-md', 20], ['--icon-lg', 24], ['--icon-xl', 32]].map(([t, s]) => [String(t), <Icon key={String(t)} name="users" size={Number(s)} />])
const DENSITY = [['--ctl-h', 'Field, select and default button height'], ['--row-h', 'Table row height'], ['--cell-pad', 'Table cell side padding'], ['--field-gap', 'Gap between form fields'], ['--panel-pad', 'Padding inside a panel']] as const

const BTN_LOOKS = [
  ['Primary', 'btn', 'The one main action on a view. Yellow with navy text.'],
  ['Dark', 'btn btn--dark', 'A main action where yellow is already in use nearby.'],
  ['Outline', 'btn btn--ghost', 'The second action next to a primary button.'],
  ['Text', 'btn btn--text', 'Low-weight actions inside cards, tables and toolbars.'],
  ['Danger', 'btn btn--danger', 'Destructive actions only: delete, remove, cancel an order.'],
] as const
const BTN_STATES = [['Rest', ''], ['Hover', ' is-hover'], ['Pressed', ' is-pressed'], ['Focus', ' is-focus'], ['Disabled', ' is-disabled'], ['Loading', ' is-loading']] as const

export default async function DesignSystemPage({ params }: P) {
  const { lang } = await params
  return (
    <DsShell sections={SECTIONS}>
      <header className="ds-head">
        <p className="eyebrow">Design system · yellow + navy theme</p>
        <h1 className="h1">Navy speaks. Yellow points.</h1>
        <p className="lede">Every fixed value of the theme, with its technical name and number. {TOKEN_COUNT} tokens, 12 basic components, light and dark.</p>
        <div className="ds-files">
          <a className="btn btn--dark btn--sm" href="/design-system/tokens.css" download>tokens.css<Icon name="download" size={14} /></a>
          <a className="btn btn--ghost btn--sm" href="/design-system/tokens.json" download>tokens.json<Icon name="download" size={14} /></a>
        </div>
      </header>

      <Section id="overview" n={1} title="Overview" lead="A calm, minimal theme: white pages, navy text, and one yellow accent that marks the next step. Dark mode swaps white for navy and keeps the same yellow.">
        <h3 className="ds-h3">Principles</h3>
        <Rules items={[
          <><b>Navy is the ink.</b> Text, icons and dark buttons are navy on light, white on dark.</>,
          <><b>Yellow is the one accent.</b> It marks the main action and one highlighted block. It is a fill, never body text.</>,
          <><b>One idea per section.</b> One short line, one visual, one button. Sections sit far apart.</>,
          <><b>Fewer words, more pictures.</b> Short phrases with an icon beat a paragraph.</>,
          <><b>Pill controls, rounded boxes.</b> Buttons and chips are pills. Every box has the same 16px corner.</>,
          <><b>Flat by default.</b> Cards have a hairline, not a shadow. Shadows are for things that float.</>,
        ]} />
        <h3 className="ds-h3">Voice and copy</h3>
        <Rules items={[
          <>Short and direct, in sentence case. No exclamation marks, no emoji.</>,
          <>Buttons start with a verb: <b>Book a call</b>, <b>Create campaign</b>, <b>Search creators</b>.</>,
          <>An error says what happened and how to fix it: <b>Enter a work email, like name@brand.com</b>.</>,
          <>Status words are fixed: <b>Live</b>, <b>Draft</b>, <b>In review</b>, <b>Awaiting approval</b>, <b>Rejected</b>, <b>Paid</b>, <b>Overdue</b>.</>,
          <>Text is upright. No italics and no underline for emphasis. Underlines are for links only.</>,
        ]} />
        <h3 className="ds-h3">How the tokens work</h3>
        <p className="ds-p">Two layers. <b>Primitives</b> (<code>--p-*</code>) hold the raw values. <b>Semantic tokens</b> say what a value is for and change between light and dark. Screens use semantic tokens only. Light is the default; dark is <code>data-mode=&quot;dark&quot;</code> on any element. Compact density is <code>data-density=&quot;compact&quot;</code>.</p>
      </Section>

      <Section id="colors" n={2} title="Colors" lead="Screens use the named roles below. The palettes under them hold the raw values and are not used directly.">
        <Rules items={[
          <>Yellow on white is too faint to read. For yellow text use <code>--accent-text</code>, never <code>--accent</code>.</>,
          <>A yellow fill always carries navy text (<code>--on-accent</code>).</>,
          <>A status is never colour alone: a word plus a dot or an icon.</>,
          <>Text needs 4.5:1 on its background. Field outlines, icons and the focus ring need 3:1. The measured ratios are in each table.</>,
        ]} />
        <h3 className="ds-h3">Surfaces</h3>
        <ColourTable rows={SURFACES} caption="Surface colours" />
        <h3 className="ds-h3">Text</h3>
        <ColourTable rows={TEXTS} caption="Text colours" />
        <h3 className="ds-h3">Borders and focus</h3>
        <ColourTable rows={BORDERS} caption="Border colours" />
        <h3 className="ds-h3">Fills and actions</h3>
        <ColourTable rows={FILLS} caption="Fill colours" />
        <h3 className="ds-h3">Status</h3>
        <ColourTable rows={STATUS} caption="Status colours" />
        <h3 className="ds-h3">Palettes (primitives)</h3>
        <div className="ds-pals">
          <Palette name="Yellow" prefix="--p-yellow-" />
          <Palette name="Navy" prefix="--p-navy-" />
          <Palette name="Grey" prefix="--p-grey-" />
          <Palette name="Green" prefix="--p-green-" />
          <Palette name="Amber" prefix="--p-amber-" />
          <Palette name="Red" prefix="--p-red-" />
          <Palette name="Violet" prefix="--p-violet-" />
        </div>
      </Section>

      <Section id="typography" n={3} title="Typography" lead="One family, Poppins, in three weights: 400 for text, 500 for controls, 600 for headings and labels. Thirteen sizes, and no others.">
        <div className="ds-demo ds-demo--col">
          {TYPE.map(([name, token, lh, weight, tracking]) => (
            <div className="ds-typerow" key={name}>
              <span style={{ fontSize: `var(${token})`, lineHeight: lh, fontWeight: Number(weight), letterSpacing: tracking, textTransform: name === 'label' ? 'uppercase' : undefined }}>Find creators your customers watch</span>
              <small className="ds-cap"><code>{token}</code> · {tokenValue(token)} · line {lh} · weight {weight}</small>
            </div>
          ))}
        </div>
        <div className="ds-scroll">
          <table className="ds-spec">
            <caption className="sr">Type styles</caption>
            <thead><tr><th>Style</th><th>Token</th><th>Size</th><th>Line height</th><th>Weight</th><th>Letter spacing</th><th>Use</th></tr></thead>
            <tbody>
              {TYPE.map(([name, token, lh, weight, tracking, use]) => (
                <tr key={name}><td><b>{name}</b></td><td><code>{token}</code></td><td><code>{tokenValue(token)}</code></td><td className="is-num">{lh}</td><td className="is-num">{weight}</td><td className="is-num">{tracking}</td><td>{use}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <Rules items={[
          <>A size written as <code>clamp(min, fluid, max)</code> shrinks on phones to the first number and grows on desktop to the last.</>,
          <>Body lines are 72 characters at most; a lead paragraph 56.</>,
          <>Numbers in tables and figures use tabular figures (<code>font-variant-numeric: tabular-nums</code>) at weight 600.</>,
          <>Button labels: large and default 16px, small 13px, all weight 600.</>,
          <>Headings are sentence case. Only the small label style is uppercase.</>,
        ]} />
      </Section>

      <Section id="spacing" n={4} title="Spacing" lead="One scale of twenty steps. Every padding, margin and gap is one of these.">
        <SpecTable rows={SPACE} caption="Spacing scale" />
        <h3 className="ds-h3">Named gaps</h3>
        <SpecTable rows={SPACE_ROLES} caption="Named spacing roles" />
        <Rules items={[
          <>Inside a component: 4 to 12. Between items in a card: 16. Inside a card: 24 to 32.</>,
          <>Between sections: <code>--sec-gap</code> on landing pages (up to 144px); 32 to 48 on work pages.</>,
          <>Space between siblings comes from the parent’s <code>gap</code>, not from margins.</>,
        ]} />
      </Section>

      <Section id="radius" n={5} title="Corner radius" lead="Five steps. Every box, large or small, shares the 16px corner.">
        <SpecTable rows={RADII} caption="Corner radius steps" />
        <Rules items={[
          <>Buttons, chips, badges, avatars and switches are pills.</>,
          <>Cards, panels, photo tiles, modals and menus use <code>--r-box</code>.</>,
          <>Fields and small tiles use <code>--r-control</code>. Checkboxes and tooltips use <code>--r-xs</code>.</>,
        ]} />
      </Section>

      <Section id="shadows" n={6} title="Shadows" lead="Four levels. Navy-tinted on light, black on dark. Cards at rest have no shadow.">
        <div className="ds-demo ds-demo--tint">
          {SHADOWS.map(([t, label]) => <State key={t} label={t}><span className="ds-shadow" style={{ boxShadow: `var(${t})` }}>{label}</span></State>)}
        </div>
        <SpecTable rows={SHADOWS.map(([t]) => [t, ' '])} caption="Shadow levels" />
      </Section>

      <Section id="border" n={7} title="Border" lead="Three widths. Outlines are drawn inside the box, so they never change its size.">
        <SpecTable rows={BORDER_W} caption="Border widths" />
      </Section>

      <Section id="duration" n={8} title="Duration" lead="Three speeds. Motion is small and quick; it stops for people who ask for reduced motion.">
        <SpecTable rows={DURATIONS} caption="Durations" />
        <p className="ds-p">The samples run four times slower than the real value so the difference is visible.</p>
      </Section>

      <Section id="easing" n={9} title="Easing" lead="Three curves: one for things that move and stay, one for arriving, one for leaving.">
        <SpecTable rows={EASINGS} caption="Easing curves" />
      </Section>

      <Section id="layer" n={10} title="Layer" lead="Eight stacking levels, from the page up to the tooltip. Nothing uses a number in between.">
        <div className="ds-demo">
          <div className="ds-layers" aria-hidden="true">
            {['Page', 'Sticky header', 'Dropdown', 'Modal', 'Toast', 'Tooltip'].map((l, i) => <span key={l} style={{ left: i * 20, top: i * 20, zIndex: i }}>{l}</span>)}
          </div>
        </div>
        <SpecTable rows={LAYERS} caption="Layers" valueHead="z-index" />
      </Section>

      <Section id="opacity" n={11} title="Opacity" lead="Three values. Disabled buttons and fields use the disabled colours instead; opacity is for whole blocks.">
        <SpecTable rows={OPACITY} caption="Opacity values" />
      </Section>

      <Section id="layout" n={12} title="Layout" lead="Content is 1280px wide at most, centred, with side padding that grows from 16px to 40px.">
        <div className="ds-scroll">
          <table className="ds-spec">
            <caption className="sr">Breakpoints</caption>
            <thead><tr><th>Name</th><th>Width</th><th>Columns</th><th>Gutter</th><th>Side padding</th></tr></thead>
            <tbody>
              <tr><td><b>Phone</b></td><td className="is-num">up to 640px</td><td className="is-num">4</td><td className="is-num">16px</td><td className="is-num">16px</td></tr>
              <tr><td><b>Tablet</b></td><td className="is-num">641 to 1020px</td><td className="is-num">8</td><td className="is-num">16px</td><td className="is-num">4% of the width</td></tr>
              <tr><td><b>Desktop</b></td><td className="is-num">1021 to 1280px</td><td className="is-num">12</td><td className="is-num">24px</td><td className="is-num">40px</td></tr>
              <tr><td><b>Wide</b></td><td className="is-num">over 1280px</td><td className="is-num">12</td><td className="is-num">24px</td><td className="is-num">content stays 1280px</td></tr>
            </tbody>
          </table>
        </div>
        <SpecTable rows={[['--max', ' ', 'Widest the content gets'], ['--gutter', ' ', 'Page side padding'], ['--hdr', ' ', 'Header height']]} caption="Layout tokens" />
        <Rules items={[
          <>Body text never runs the full width: cap it at 72 characters.</>,
          <>Card grids are 3 across on desktop, 2 on tablet, 1 on phone.</>,
          <>Work pages may use a side panel of 240px and a detail panel of 300px around the main column.</>,
        ]} />
      </Section>

      <Section id="icon" n={13} title="Icon" lead="One outline set on a 24px grid, round caps and joins, stroke 1.7. Icons take the colour of the text beside them.">
        <SpecTable rows={ICONS} caption="Icon sizes" />
        <div className="ds-demo">
          {['search', 'users', 'film', 'chart', 'globe', 'bookmark', 'bell', 'message', 'shield', 'clock', 'download', 'settings'].map((n) => <Icon key={n} name={n} size={24} />)}
        </div>
        <Rules items={[
          <>An icon never replaces a label on a main action. An icon-only button needs an <code>aria-label</code>.</>,
          <>No filled icons, no second icon set, no emoji as icons.</>,
        ]} />
      </Section>

      <Section id="density" n={14} title="Density" lead="Two densities. Comfortable is the default for landing pages. Compact is for work pages, tables and dashboards.">
        <div className="ds-scroll">
          <table className="ds-spec">
            <caption className="sr">Density values</caption>
            <thead><tr><th>Token</th><th>Comfortable</th><th>Compact</th><th>Use</th></tr></thead>
            <tbody>{DENSITY.map(([t, use]) => <tr key={t}><td><code>{t}</code></td><td><code>{tokenValue(t)}</code></td><td><code>{compactValue(t)}</code></td><td>{use}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="ds-demo ds-demo--grid">
          {(['comfortable', 'compact'] as const).map((d) => (
            <div key={d} className="ds-state" data-density={d === 'compact' ? 'compact' : undefined} style={{ width: '100%', justifyItems: 'stretch' }}>
              <div className="ds-work__form">
                <input className="ds-input" placeholder="Campaign name" aria-label={`Campaign name, ${d}`} />
                <div className="ds-scroll">
                  <table className="ds-table"><thead><tr><th>Campaign</th><th className="is-num">Views</th></tr></thead><tbody><tr><td><b>Sample launch</b></td><td className="is-num">120K</td></tr><tr><td><b>Sample promo</b></td><td className="is-num">84K</td></tr></tbody></table>
                </div>
              </div>
              <small>{d}</small>
            </div>
          ))}
        </div>
      </Section>

      <Section id="components" n={15} title="Components" lead="Twelve basic components. Each is shown in every state. Complex pieces (date pickers, charts, editors) are built per page from these.">
        <h3 className="ds-h3">1 · Button</h3>
        <p className="ds-p">One pill shape. Three sizes: small 36px, default 44px, large 50px. Class <code>.btn</code> plus a look.</p>
        {BTN_LOOKS.map(([name, cls, use]) => (
          <div key={name} className="ds-state" style={{ width: '100%', justifyItems: 'stretch' }}>
            <div className="ds-demo">
              {BTN_STATES.map(([label, state]) => <State key={label} label={label}><button type="button" className={cls + state} tabIndex={state ? -1 : undefined}>{name === 'Danger' ? 'Delete' : 'Book a call'}</button></State>)}
            </div>
            <small><code>.{cls.replace(/ /g, '.')}</code> · {use}</small>
          </div>
        ))}
        <div className="ds-demo">
          <State label="Large · 50px · .btn--lg"><button type="button" className="btn btn--lg">Create campaign<Arrow size={16} /></button></State>
          <State label="Default · 44px"><button type="button" className="btn">Create campaign<Arrow size={15} /></button></State>
          <State label="Small · 36px · .btn--sm"><button type="button" className="btn btn--sm">Create campaign</button></State>
          <State label="Icon only · .btn--icon"><button type="button" className="btn btn--ghost btn--icon" aria-label="Save"><Icon name="bookmark" size={18} /></button></State>
        </div>
        <div className="ds-demo ds-demo--navy">
          <State label="On a navy block"><button type="button" className="btn">Book a call</button></State>
          <State label="White · .btn--white"><button type="button" className="btn btn--white">See pricing</button></State>
        </div>

        <h3 className="ds-h3">2 · Text field</h3>
        <p className="ds-p">Label above, helper or error below. Height follows the density. The error state has a message; colour alone is not enough.</p>
        <div className="ds-demo ds-demo--grid">
          <div className="ds-field"><label htmlFor="ds-f1">Work email</label><input id="ds-f1" className="ds-input" placeholder="name@brand.com" /><p className="ds-help">Rest. We reply within one working day.</p></div>
          <div className="ds-field"><label htmlFor="ds-f2">Work email</label><input id="ds-f2" className="ds-input is-hover" placeholder="name@brand.com" tabIndex={-1} /><p className="ds-help">Hover</p></div>
          <div className="ds-field"><label htmlFor="ds-f3">Work email</label><input id="ds-f3" className="ds-input is-focus" defaultValue="sample@brand.com" tabIndex={-1} /><p className="ds-help">Focus</p></div>
          <div className="ds-field"><label htmlFor="ds-f4">Work email</label><input id="ds-f4" className="ds-input is-error" defaultValue="sample@" aria-invalid="true" aria-describedby="ds-f4e" tabIndex={-1} /><p className="ds-help ds-help--error" id="ds-f4e"><Icon name="close" size={12} />Enter a work email, like name@brand.com</p></div>
          <div className="ds-field"><label htmlFor="ds-f5">Work email</label><input id="ds-f5" className="ds-input" placeholder="name@brand.com" disabled /><p className="ds-help">Disabled</p></div>
          <div className="ds-field"><label htmlFor="ds-f6">Search</label><span className="ds-affix"><Icon name="search" size={16} /><input id="ds-f6" className="ds-input" placeholder="Search creators" /><span className="ds-affix__end">⌘K</span></span><p className="ds-help">With an icon and a hint</p></div>
          <div className="ds-field"><label htmlFor="ds-f7">Brief</label><textarea id="ds-f7" className="ds-textarea" placeholder="What is the campaign about?" /><p className="ds-help">Text area</p></div>
        </div>

        <h3 className="ds-h3">3 · Select</h3>
        <div className="ds-demo ds-demo--grid">
          <div className="ds-field"><span className="ds-label">Market</span><button type="button" className="ds-select">Vietnam<Icon name="chevron" size={16} /></button><p className="ds-help">Closed</p></div>
          <div className="ds-field"><span className="ds-label">Market</span><button type="button" className="ds-select is-focus" aria-expanded="true" tabIndex={-1}>Vietnam<Icon name="chevron" size={16} /></button>
            <ul className="ds-menu" role="listbox" aria-label="Market">
              <li role="option" aria-selected="true">Vietnam<Icon name="check" size={16} /></li>
              <li role="option" aria-selected="false" className="is-hover">Japan</li>
              <li role="option" aria-selected="false">Korea</li>
              <li role="option" aria-selected="false" aria-disabled="true">Brazil (soon)</li>
            </ul>
            <p className="ds-help">Open: selected, hover, rest, disabled</p></div>
          <div className="ds-field"><span className="ds-label">Market</span><button type="button" className="ds-select is-error" tabIndex={-1}>Choose a market<Icon name="chevron" size={16} /></button><p className="ds-help ds-help--error"><Icon name="close" size={12} />Choose a market to continue</p></div>
          <div className="ds-field"><span className="ds-label">Market</span><button type="button" className="ds-select" disabled>Vietnam<Icon name="chevron" size={16} /></button><p className="ds-help">Disabled</p></div>
        </div>

        <h3 className="ds-h3">4 · Checkbox, radio, switch</h3>
        <div className="ds-demo">
          <State label="Rest"><label className="ds-opt"><input type="checkbox" /><i><Icon name="check" size={14} stroke={2.4} /></i>Verified only</label></State>
          <State label="Hover"><label className="ds-opt is-hover"><input type="checkbox" tabIndex={-1} /><i><Icon name="check" size={14} stroke={2.4} /></i>Verified only</label></State>
          <State label="Checked"><label className="ds-opt"><input type="checkbox" defaultChecked /><i><Icon name="check" size={14} stroke={2.4} /></i>Verified only</label></State>
          <State label="Focus"><label className="ds-opt is-focus"><input type="checkbox" defaultChecked tabIndex={-1} /><i><Icon name="check" size={14} stroke={2.4} /></i>Verified only</label></State>
          <State label="Error"><label className="ds-opt is-error"><input type="checkbox" tabIndex={-1} /><i><Icon name="check" size={14} stroke={2.4} /></i>I accept the terms</label></State>
          <State label="Disabled"><label className="ds-opt is-disabled"><input type="checkbox" disabled /><i><Icon name="check" size={14} stroke={2.4} /></i>Verified only</label></State>
        </div>
        <div className="ds-demo">
          <State label="Radio, rest"><label className="ds-opt ds-opt--radio"><input type="radio" name="ds-r" /><i />Cards</label></State>
          <State label="Radio, selected"><label className="ds-opt ds-opt--radio"><input type="radio" name="ds-r" defaultChecked /><i />Table</label></State>
          <State label="Radio, disabled"><label className="ds-opt ds-opt--radio is-disabled"><input type="radio" disabled /><i />Map</label></State>
          <State label="Switch, off"><label className="ds-opt ds-switch"><input type="checkbox" role="switch" /><i />Email me updates</label></State>
          <State label="Switch, on"><label className="ds-opt ds-switch"><input type="checkbox" role="switch" defaultChecked /><i />Email me updates</label></State>
          <State label="Switch, disabled"><label className="ds-opt ds-switch is-disabled"><input type="checkbox" role="switch" disabled /><i />Email me updates</label></State>
        </div>

        <h3 className="ds-h3">5 · Badge and status tag</h3>
        <p className="ds-p">24px pill. A status is a dot plus the product’s own word.</p>
        <div className="ds-demo">
          <span className="ds-badge">Draft</span>
          <span className="ds-badge ds-badge--info">In review</span>
          <span className="ds-badge ds-badge--warn">Awaiting approval</span>
          <span className="ds-badge ds-badge--ok">Live</span>
          <span className="ds-badge ds-badge--ok">Paid</span>
          <span className="ds-badge ds-badge--bad">Rejected</span>
          <span className="ds-badge ds-badge--bad">Overdue</span>
          <span className="ds-badge ds-badge--ok ds-badge--icon"><Icon name="check" size={12} />Verified</span>
          <span className="ds-badge ds-badge--solid">New</span>
          <span className="ds-badge ds-badge--brand">Recommended</span>
        </div>

        <h3 className="ds-h3">6 · Chip</h3>
        <p className="ds-p">32px pill for filters and removable tags. A selected chip turns dark.</p>
        <div className="ds-demo">
          <State label="Rest"><button type="button" className="ds-chipbtn" aria-pressed="false">Beauty</button></State>
          <State label="Hover"><button type="button" className="ds-chipbtn is-hover" aria-pressed="false" tabIndex={-1}>Beauty</button></State>
          <State label="Selected"><button type="button" className="ds-chipbtn" aria-pressed="true">Beauty</button></State>
          <State label="Focus"><button type="button" className="ds-chipbtn is-focus" aria-pressed="false" tabIndex={-1}>Beauty</button></State>
          <State label="Removable"><button type="button" className="ds-chipbtn" aria-label="Remove Vietnam">Vietnam<Icon name="close" size={12} /></button></State>
          <State label="Disabled"><button type="button" className="ds-chipbtn" disabled>Beauty</button></State>
        </div>

        <h3 className="ds-h3">7 · Card</h3>
        <div className="ds-demo ds-demo--grid">
          <article className="ds-card"><h4>Card</h4><p>Surface with a hairline. The default box.</p></article>
          <article className="ds-card ds-card--link is-hover"><h4>Link card, hover</h4><p>Lifts 2px and gains the level 1 shadow.</p></article>
          <article className="ds-card is-selected"><h4>Selected</h4><p>2px outline and the selected fill.</p></article>
          <article className="ds-card ds-card--tint"><h4>Tint</h4><p>The raised surface, no outline.</p></article>
          <article className="ds-card ds-card--navy"><h4>Navy block</h4><p>One per page at most.</p></article>
          <article className="ds-card ds-card--accent"><h4>Yellow block</h4><p>The closing call to action.</p></article>
        </div>

        <h3 className="ds-h3">8 · Tabs and segmented control</h3>
        <div className="ds-demo ds-demo--col" style={{ justifyItems: 'stretch' }}>
          <div className="ds-tabs" role="tablist" aria-label="Sample tabs">
            <button type="button" role="tab" aria-selected="true">Overview</button>
            <button type="button" role="tab" aria-selected="false" className="is-hover" tabIndex={-1}>Creators (hover)</button>
            <button type="button" role="tab" aria-selected="false">Content</button>
            <button type="button" role="tab" aria-selected="false" disabled>Reports (disabled)</button>
          </div>
          <div><div className="ds-seg" role="group" aria-label="View"><button type="button" aria-pressed="true">Table</button><button type="button" aria-pressed="false">Cards</button></div></div>
        </div>

        <h3 className="ds-h3">9 · Table</h3>
        <p className="ds-p">Small caps header on the raised surface, hairline between rows, numbers right-aligned in tabular figures. Rows are 56px, or 40px in compact density.</p>
        <div className="ds-scroll">
          <table className="ds-table">
            <thead><tr><th>Campaign</th><th>Market</th><th>Status</th><th className="is-num">Views</th></tr></thead>
            <tbody>
              <tr><td><b>Sample launch</b> (rest)</td><td>Vietnam</td><td><span className="ds-badge ds-badge--ok">Live</span></td><td className="is-num">120K</td></tr>
              <tr className="is-hover"><td><b>Sample promo</b> (hover)</td><td>Japan</td><td><span className="ds-badge ds-badge--warn">Awaiting approval</span></td><td className="is-num">84K</td></tr>
              <tr className="is-selected"><td><b>Sample season</b> (selected)</td><td>Korea</td><td><span className="ds-badge">Draft</span></td><td className="is-num">0</td></tr>
            </tbody>
          </table>
        </div>

        <h3 className="ds-h3">10 · Tooltip and toast</h3>
        <div className="ds-demo">
          <State label="Tooltip"><span className="ds-tip" role="tooltip">Average of the last 12 posts</span></State>
          <State label="Toast"><div className="ds-toast" role="status"><Icon name="check" size={18} />Campaign saved<button type="button">Undo</button></div></State>
        </div>

        <h3 className="ds-h3">11 · Modal</h3>
        <p className="ds-p">Header, body, footer. 480px wide by default; 640px for forms. Actions sit on the right with the main one last.</p>
        <div className="ds-scrim">
          <div className="ds-modal" role="dialog" aria-label="Sample dialog">
            <header><h4>Delete this draft?</h4><button type="button" className="btn btn--text btn--icon btn--sm" aria-label="Close"><Icon name="close" size={16} /></button></header>
            <div>The draft and its notes are removed. This cannot be undone.</div>
            <footer><button type="button" className="btn btn--ghost btn--sm">Keep draft</button><button type="button" className="btn btn--danger btn--sm">Delete draft</button></footer>
          </div>
        </div>

        <h3 className="ds-h3">12 · Avatar and empty state</h3>
        <div className="ds-demo">
          <State label="Small · 28px"><span className="ds-avatar ds-avatar--sm">AK</span></State>
          <State label="Default · 40px"><span className="ds-avatar">AK</span></State>
          <State label="Large · 56px"><span className="ds-avatar ds-avatar--lg"><img src="/sample/c6.jpg" alt="Sample creator" /></span></State>
          <State label="Group"><span className="ds-avatars"><span className="ds-avatar">AK</span><span className="ds-avatar">MT</span><span className="ds-avatar">+4</span></span></State>
        </div>
        <div className="ds-empty">
          <Icon name="inbox" size={32} />
          <h4>No campaigns yet</h4>
          <p>Create your first campaign to see it here.</p>
          <button type="button" className="btn btn--sm">Create campaign</button>
        </div>
      </Section>

      <Section id="examples" n={16} title="Examples" lead="Two sample screens built only from the tokens and components above. Names and numbers are made up.">
        <h3 className="ds-h3">Landing section · comfortable</h3>
        <div className="ds-eg">
          <div className="ds-eg__hero">
            <p className="ds-k">Creator marketing · 11 markets</p>
            <h3>Find creators your customers watch.</h3>
            <p>Local creators. Rates up front.</p>
            <button type="button" className="btn btn--lg">Search creators<Arrow size={16} /></button>
          </div>
          <div className="ds-eg__cards">
            <article className="ds-card"><Icon name="search" size={24} /><h4>Find creators yourself</h4><p>Search. Compare. Book.</p></article>
            <article className="ds-card"><Icon name="users" size={24} /><h4>Let our team run it</h4><p>One manager. Every market.</p></article>
            <article className="ds-card"><Icon name="film" size={24} /><h4>Get videos edited</h4><p>Raw footage in. Posts out.</p></article>
          </div>
          <div className="ds-eg__cta"><b>Start with one market.</b><button type="button" className="btn btn--dark">Book a call</button></div>
        </div>
        <h3 className="ds-h3">Work page · compact</h3>
        <div className="ds-work" data-density="compact">
          <form className="ds-card ds-work__form" aria-label="Sample filters">
            <div className="ds-field"><label htmlFor="ds-w1">Search</label><input id="ds-w1" className="ds-input" placeholder="Campaign name" /></div>
            <div className="ds-field"><span className="ds-label">Status</span><button type="button" className="ds-select">All statuses<Icon name="chevron" size={16} /></button></div>
            <label className="ds-opt"><input type="checkbox" defaultChecked /><i><Icon name="check" size={14} stroke={2.4} /></i>Only my campaigns</label>
            <button type="button" className="btn btn--sm">Apply filters</button>
          </form>
          <div className="ds-scroll">
            <table className="ds-table">
              <thead><tr><th>Campaign</th><th>Market</th><th>Status</th><th className="is-num">Creators</th><th className="is-num">Views</th></tr></thead>
              <tbody>
                <tr><td><b>Sample launch</b></td><td>Vietnam</td><td><span className="ds-badge ds-badge--ok">Live</span></td><td className="is-num">12</td><td className="is-num">120K</td></tr>
                <tr><td><b>Sample promo</b></td><td>Japan</td><td><span className="ds-badge ds-badge--warn">Awaiting approval</span></td><td className="is-num">8</td><td className="is-num">84K</td></tr>
                <tr><td><b>Sample season</b></td><td>Korea</td><td><span className="ds-badge ds-badge--info">In review</span></td><td className="is-num">5</td><td className="is-num">0</td></tr>
                <tr><td><b>Sample retro</b></td><td>Philippines</td><td><span className="ds-badge ds-badge--bad">Overdue</span></td><td className="is-num">3</td><td className="is-num">41K</td></tr>
                <tr><td><b>Sample idea</b></td><td>Thailand</td><td><span className="ds-badge">Draft</span></td><td className="is-num">0</td><td className="is-num">0</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <p className="ds-p">Full-size versions: the <TLink lang={lang} to="/" cta="ds_to_home">home page</TLink> and the <TLink lang={lang} to="/theme/work" cta="ds_to_work">example work page</TLink>.</p>
      </Section>

      <Section id="assets" n={17} title="Assets" lead="The wordmark on the four backgrounds it may sit on. The files here are placeholders until the final logo files arrive.">
        <div className="ds-logos">
          <div className="ds-logo"><span data-mode="light" style={{ background: 'var(--bg)' }}><img src="/logo-yellow.png" alt="MegaEvolution wordmark on white" /></span><small className="ds-cap">On white · logo-yellow.png</small></div>
          <div className="ds-logo"><span style={{ background: 'var(--p-navy-900)' }}><img src="/logo-yellow-dark.png" alt="MegaEvolution wordmark on navy" /></span><small className="ds-cap">On navy and in dark mode · logo-yellow-dark.png</small></div>
          <div className="ds-logo"><span style={{ background: 'var(--p-yellow-500)' }}><img src="/logo-yellow.png" alt="MegaEvolution wordmark on yellow" /></span><small className="ds-cap">On yellow · logo-yellow.png</small></div>
          <div className="ds-logo"><span style={{ background: 'var(--p-grey-50)' }}><img src="/icon.svg" alt="MegaEvolution app icon" style={{ width: 56 }} /></span><small className="ds-cap">Favicon and app icon · icon.svg</small></div>
        </div>
        <Rules items={[
          <>Header size: 164px wide on desktop, 142px on phones. Keep clear space of one letter-height around it.</>,
          <>Do not recolour, stretch, outline or place the wordmark on a photo.</>,
        ]} />
      </Section>
    </DsShell>
  )
}
