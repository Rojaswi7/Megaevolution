// /design-system/foundations — every token with its technical name, value and use.
// Values come from design-system/tokens.json, so this page cannot drift from the code.
import '@/design-system/components.css'
import '@/styles/ds-docs.css'
import { pageMeta } from '@/lib/seo'
import { DocFrame, DsIcon, Section, Sub, Rules, ColourTable, Palette, SpecTable, FactTable, type ColourRow, type SpecRow } from '@/components/ds/parts'
import { ICON_PATHS } from '@/design-system/docs.mjs'
import { TOKEN_COUNT, tokenValue, compactValue } from '@/lib/ds'

type P = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: P) {
  const { lang } = await params
  return pageMeta({ lang, path: '/design-system/foundations', title: 'Foundations — Design System', description: 'Every colour, type size, spacing step and other token of the MegaEvolution theme, with its name and value in light and dark.', noindex: true })
}

const SURFACES: ColourRow[] = [
  ['--bg', 'The page background'],
  ['--surface', 'Cards, panels, forms, table bodies, menus'],
  ['--surface-raised', 'Tinted blocks, table heads, resting chips, tab rails'],
  ['--surface-sunken', 'Wells, tracks, the switch rail'],
  ['--surface-hover', 'Hovered row, menu item or quiet button'],
  ['--surface-selected', 'Selected row, card or menu item'],
  ['--accent-soft', 'A softly highlighted panel; avatar initials'],
  ['--accent', 'The yellow block and the primary button'],
  ['--highlight-bg', 'The navy block. One per page at most'],
  ['--highlight-bg-2', 'A raised area inside the navy block'],
  ['--surface-inverse', 'Tooltips, toasts, selected chips'],
  ['--scrim', 'The veil behind a modal'],
]
const TEXTS: ColourRow[] = [
  ['--text', 'Headings and main text', '--bg', 4.5],
  ['--text-muted', 'Body copy', '--bg', 4.5],
  ['--text-subtle', 'Captions, labels, meta', '--surface-raised', 4.5],
  ['--text-placeholder', 'Placeholder inside a field', '--input-bg', 4.5],
  ['--text-disabled', 'Disabled labels. Exempt from the contrast rule', '--bg'],
  ['--text-link', 'Links: text colour plus an underline', '--bg', 4.5],
  ['--accent-text', 'The only yellow allowed as text', '--bg', 4.5],
  ['--on-accent', 'Text on yellow', '--accent', 4.5],
  ['--btn-secondary-text', 'Text on the dark button', '--btn-secondary-bg', 4.5],
  ['--text-on-inverse', 'Text in tooltips and toasts', '--surface-inverse', 4.5],
  ['--text-on-navy', 'Text on the navy block', '--highlight-bg', 4.5],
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
  ['--btn-primary-bg', 'Primary button (yellow)'],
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

// class, token, phone size, desktop size, line height, weight, letter spacing, use
const TYPE: readonly (readonly [string, string, string, string, string, string, string, string])[] = [
  ['ds-title', '--fs-title', '36px', '64px', '1.04', '600', '-0.04em', 'Page title (h1). One per page'],
  ['ds-section', '--fs-section', '28px', '48px', '1.15', '600', '-0.025em', 'Section title (h2) on landing pages'],
  ['ds-head', '--fs-head', '24px', '32px', '1.2', '600', '-0.02em', 'Section title on work pages; large heading inside a section'],
  ['ds-head-sm', '--fs-head-sm', '20px', '24px', '1.25', '600', '-0.02em', 'Small heading, big figure'],
  ['ds-card-title-lg', '--fs-card-lg', '20px', '20px', '1.3', '600', '-0.015em', 'Large card title, modal title'],
  ['ds-card-title', '--fs-card', '18px', '18px', '1.3', '600', '-0.015em', 'Card title (h3), accordion heading'],
  ['ds-lede', '--fs-lede', '17px', '20px', '1.55', '400', '0', 'Lead paragraph under a title'],
  ['ds-body', '--fs-body', '16px', '16px', '1.6', '400', '0', 'Body copy; default and large button labels (at 600)'],
  ['ds-small', '--fs-small', '14px', '14px', '1.5', '400', '0', 'Secondary copy, table cells, fields'],
  ['ds-note', '--fs-note', '13px', '13px', '1.45', '400', '0', 'Helper text, chips, small button labels'],
  ['ds-caption', '--fs-caption', '12px', '12px', '1.4', '400', '0', 'Captions, meta, badges'],
  ['ds-label', '--fs-label', '11px', '11px', '1.3', '600', '0.14em', 'Small caps label above a title; table heads'],
  ['ds-micro', '--fs-micro', '10px', '10px', '1.2', '600', '0.05em', 'Badges on media only'],
]

const SPACE_STEPS = ['--space-2', '--space-4', '--space-6', '--space-8', '--space-10', '--space-12', '--space-14', '--space-16', '--space-20', '--space-24', '--space-28', '--space-32', '--space-40', '--space-48', '--space-56', '--space-64', '--space-80', '--space-96', '--space-112', '--space-144']
const SPACE_USE: Record<string, string> = {
  '--space-2': 'Hairline nudges', '--space-4': 'Icon to text inside a badge', '--space-6': 'Label to field; dot to word', '--space-8': 'Icon to label in a button; between chips',
  '--space-10': 'Badge and menu item side padding', '--space-12': 'Chip side padding; parts of a section heading', '--space-14': 'Field side padding', '--space-16': 'Between form fields; between items in a card; phone page padding',
  '--space-20': 'Modal header padding', '--space-24': 'Default button side padding; inside cards; between cards', '--space-28': 'Large button side padding', '--space-32': 'Inside large cards; between blocks',
  '--space-40': 'Empty state padding; desktop page padding', '--space-48': 'Between blocks in a section; section gap on work pages', '--space-56': 'Between groups on phones', '--space-64': 'Section gap on phones',
  '--space-80': 'Section gap on tablets', '--space-96': 'Section gap on small desktops', '--space-112': 'Section gap on desktops', '--space-144': 'Largest section gap',
}
const bar = (token: string) => <i className="doc-bar" style={{ width: `min(var(${token}), 100%)` }} />
const SPACE: SpecRow[] = SPACE_STEPS.map((t) => [t, bar(t), SPACE_USE[t]])
const SPACE_ROLES: SpecRow[] = ['--sec-gap', '--hdr-gap', '--card-pad', '--stack', '--gutter', '--max'].map((t) => [t, t === '--max' ? ' ' : bar(t)])
const RADII: SpecRow[] = ['--r-hair', '--r-xs', '--r-control', '--r-box', '--r-pill'].map((t) => [t, <i key={t} className="doc-rad" style={{ borderRadius: `var(${t})` }} />])
const SHADOWS = [['--shadow-card', 'Level 1'], ['--shadow-raised', 'Level 2'], ['--shadow-toast', 'Level 3'], ['--shadow-modal', 'Level 4']] as const
const BORDER_W: SpecRow[] = ['--bw-hair', '--bw-control', '--bw-focus'].map((t) => [t, <i key={t} className="doc-line" style={{ borderTopWidth: `var(${t})` }} />])
const DURATIONS: SpecRow[] = ['--dur-fast', '--dur-base', '--dur-slow'].map((t) => [t, <span key={t} className="doc-track"><i className="doc-move" style={{ animationDuration: `calc(var(${t}) * 4)`, animationTimingFunction: 'var(--ease-standard)' }} /></span>])
const EASINGS: SpecRow[] = ['--ease-standard', '--ease-enter', '--ease-exit'].map((t) => [t, <span key={t} className="doc-track"><i className="doc-move" style={{ animationTimingFunction: `var(${t})` }} /></span>])
const LAYERS: SpecRow[] = ['--z-base', '--z-raised', '--z-sticky', '--z-dropdown', '--z-overlay', '--z-modal', '--z-toast', '--z-tooltip'].map((t) => [t, ' '])
const OPACITY: SpecRow[] = ['--op-disabled', '--op-subtle', '--op-scrim'].map((t) => [t, <i key={t} className="doc-swatch" style={{ display: 'block', background: 'var(--text)', opacity: `var(${t})` }} />])
const ICONS: SpecRow[] = ([['--icon-sm', 16], ['--icon-md', 20], ['--icon-lg', 24], ['--icon-xl', 32]] as const).map(([t, s]) => [t, <DsIcon key={t} name="users" size={s} />])
const RATIOS = [['--ratio-portrait', 'ds-media'], ['--ratio-square', 'ds-media ds-media--square'], ['--ratio-wide', 'ds-media ds-media--wide'], ['--ratio-story', 'ds-media ds-media--story']] as const
const DENSITY = [['--ctl-h', 'Field, select and default button height'], ['--row-h', 'Table row height'], ['--cell-pad', 'Table cell side padding'], ['--field-gap', 'Gap between form fields'], ['--panel-pad', 'Padding inside a card or panel']] as const

export default async function DesignSystemFoundations({ params }: P) {
  const { lang } = await params
  return (
    <DocFrame lang={lang} current="/design-system/foundations">
      <header className="doc-hero">
        <p className="ds-label">Design system · foundations</p>
        <h1 className="ds-title">{TOKEN_COUNT} tokens.</h1>
        <p className="ds-lede">Every fixed value, with its technical name, its number and what it is for.</p>
      </header>

      <Section id="colors" flag="Fixed" title="Colors" lead="Pages and components use the named roles below. The palettes at the end hold the raw values and are not used directly.">
        <Rules items={[
          <>Yellow on white measures 1.5:1. It is never text on a light background; for yellow text use <code>--accent-text</code>.</>,
          <>A yellow fill always carries navy text (<code>--on-accent</code>).</>,
          <>A status is never colour alone: a word plus a dot or an icon.</>,
          <>Text needs 4.5:1 on its background. Field outlines, icons and the focus ring need 3:1. The measured ratios are in each table; a failing one would show in red.</>,
          <>Inside a navy block, add the class <code>ds-on-navy</code>: text, borders and hover colours re-point themselves, so components need no navy version.</>,
        ]} />
        <Sub>Surfaces</Sub>
        <ColourTable rows={SURFACES} caption="Surface colours" />
        <Sub>Text</Sub>
        <ColourTable rows={TEXTS} caption="Text colours" />
        <Sub>Borders and focus</Sub>
        <ColourTable rows={BORDERS} caption="Border colours" />
        <Sub>Fills and actions</Sub>
        <ColourTable rows={FILLS} caption="Fill colours" />
        <Sub>Status</Sub>
        <ColourTable rows={STATUS} caption="Status colours" />
        <Sub>Palettes (primitives)</Sub>
        <div className="doc-pals">
          <Palette name="Yellow" prefix="--p-yellow-" />
          <Palette name="Navy" prefix="--p-navy-" />
          <Palette name="Grey" prefix="--p-grey-" />
          <Palette name="Ink (dark mode)" prefix="--p-ink-" />
          <Palette name="Green" prefix="--p-green-" />
          <Palette name="Amber" prefix="--p-amber-" />
          <Palette name="Red" prefix="--p-red-" />
          <Palette name="Violet" prefix="--p-violet-" />
        </div>
      </Section>

      <Section id="typography" flag="Fixed" title="Typography" lead="One family, Poppins, in three weights: 400 for text, 500 for chips and links, 600 for headings, labels and buttons. Thirteen sizes, and no others.">
        <div className="doc-demo doc-demo--col">
          {TYPE.map(([cls, token, , , lh, weight]) => (
            <div className="doc-typerow" key={cls}>
              <span className={cls}>Find creators your customers watch</span>
              <small className="ds-caption"><code>.{cls}</code> · <code>{token}</code> · {tokenValue(token)} · line {lh} · weight {weight}</small>
            </div>
          ))}
        </div>
        <div className="doc-scroll">
          <table className="doc-spec">
            <caption className="ds-sr">Type styles</caption>
            <thead><tr><th>Class</th><th>Token</th><th>Phone</th><th>Desktop</th><th>Line height</th><th>Weight</th><th>Letter spacing</th><th>Use</th></tr></thead>
            <tbody>
              {TYPE.map(([cls, token, phone, desktop, lh, weight, tracking, use]) => (
                <tr key={cls}><td><code>.{cls}</code></td><td><code>{token}</code></td><td className="is-num">{phone}</td><td className="is-num">{desktop}</td><td className="is-num">{lh}</td><td className="is-num">{weight}</td><td className="is-num">{tracking}</td><td>{use}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <Rules items={[
          <>The five largest sizes are fluid. Between the phone and desktop values they follow the screen width, for example <code>--fs-title</code> is <code>{tokenValue('--fs-title')}</code>.</>,
          <>Body lines are 72 characters at most; a lead paragraph is 56.</>,
          <>Numbers in tables and big figures use the class <code>ds-num</code>: weight 600 with tabular figures.</>,
          <>Headings are sentence case and one weight throughout. Only <code>ds-label</code> is uppercase.</>,
          <>No italics and no underline for emphasis. Underlines mean “link”.</>,
          <>Heading levels follow the page outline (h1, h2, h3 in order). The class sets the look; the tag sets the meaning.</>,
        ]} />
      </Section>

      <Section id="spacing" flag="Fixed" title="Spacing" lead="One scale of twenty steps. Every padding, margin and gap is one of these. The token name is the pixel value.">
        <SpecTable rows={SPACE} caption="Spacing scale" />
        <Sub>Named gaps</Sub>
        <SpecTable rows={SPACE_ROLES} caption="Named gaps" />
        <Rules items={[
          <>Space between siblings comes from the parent’s <code>gap</code>, not from margins on the children.</>,
          <>Inside a component use 4 to 16. Inside a card 24 to 32. Between blocks 32 to 64. Between sections <code>--sec-gap</code> on landing pages and 32 to 48 on work pages.</>,
          <>A value that is not on the scale is rounded to the nearest step. Steps are not added per page.</>,
        ]} />
      </Section>

      <Section id="radius" flag="Fixed" title="Corner radius" lead="Five steps. Every box, large or small, shares the 16px corner.">
        <SpecTable rows={RADII} caption="Corner radius steps" />
        <Rules items={[
          <>Buttons, chips, badges, avatars, switches and page numbers are pills.</>,
          <>Cards, panels, media tiles, menus, modals and table frames use <code>--r-box</code>.</>,
          <>Fields, menu items, alerts and toasts use <code>--r-control</code>. Checkboxes, tooltips and skeleton lines use <code>--r-xs</code>.</>,
          <>A box inside a box keeps the same radius. Corners are never mixed on one page.</>,
        ]} />
      </Section>

      <Section id="shadows" flag="Fixed" title="Shadows" lead="Four levels. Navy-tinted on light, black on dark. A card at rest has a hairline and no shadow.">
        <div className="doc-demo doc-demo--tint">
          {SHADOWS.map(([t, label]) => <div className="doc-item" key={t}><span className="doc-shadow" style={{ boxShadow: `var(${t})` }}>{label}</span><small><code>{t}</code></small></div>)}
        </div>
        <SpecTable rows={SHADOWS.map(([t]) => [t, ' '])} caption="Shadow levels" sample={false} />
      </Section>

      <Section id="border" flag="Fixed" title="Border" lead="Three widths. Outlines are drawn inside the box, so adding one never changes a component’s size.">
        <SpecTable rows={BORDER_W} caption="Border widths" />
      </Section>

      <Section id="motion" flag="Fixed" title="Duration and easing" lead="Three speeds and three curves. Motion is small and quick, and it stops for people who ask their device for reduced motion.">
        <SpecTable rows={DURATIONS} caption="Durations" />
        <SpecTable rows={EASINGS} caption="Easing curves" />
        <Rules items={[
          <>The duration samples run four times slower than the real value so the difference can be seen.</>,
          <>What may move: colour, a 2px lift, a 3px arrow nudge, a fade, a 4% image zoom. Nothing loops for attention.</>,
        ]} />
      </Section>

      <Section id="layer" flag="Fixed" title="Layer" lead="Eight stacking levels, from the page up to the tooltip. Nothing uses a number in between.">
        <SpecTable rows={LAYERS} caption="Layers" valueHead="z-index" sample={false} />
      </Section>

      <Section id="opacity" flag="Fixed" title="Opacity" lead="Three values. Disabled buttons and fields use the disabled colours instead; opacity is for whole blocks.">
        <SpecTable rows={OPACITY} caption="Opacity values" />
      </Section>

      <Section id="icon" flag="Fixed" title="Icon" lead="One outline set on a 24px grid, round caps and joins, stroke 1.7. An icon takes the colour of the text beside it.">
        <SpecTable rows={ICONS} caption="Icon sizes" />
        <div className="doc-demo">
          {Object.keys(ICON_PATHS).map((n) => <div className="doc-item" key={n}><DsIcon name={n} size={24} /><small>{n}</small></div>)}
        </div>
        <Rules items={[
          <>An icon is an inline <code>svg</code> with the class <code>ds-icon</code>: no fill, stroke in the current text colour.</>,
          <>An icon never replaces the label on a main action. An icon-only button needs an <code>aria-label</code>.</>,
          <>No filled icons, no second icon set, no emoji as icons, and no real platform logos inside the system.</>,
          <>The icons above ship with the system; the product’s full icon set is drawn to the same grid and stroke.</>,
        ]} />
      </Section>

      <Section id="media" flag="Fixed" title="Media shapes" lead="Photos and video come in four shapes and no others, always with the 16px corner.">
        <div className="doc-demo">
          <div className="doc-ratios">
            {RATIOS.map(([t, cls]) => <div className="doc-item" key={t}><span className={cls} /><small><code>{t}</code> · {tokenValue(t)}</small></div>)}
          </div>
        </div>
        <SpecTable rows={RATIOS.map(([t]) => [t, ' '])} caption="Media shapes" sample={false} />
      </Section>

      <Section id="density" flag="Fixed" title="Density" lead="Two densities. Comfortable is the default, for landing pages. Compact is for work pages, tables and dashboards.">
        <div className="doc-scroll">
          <table className="doc-spec">
            <caption className="ds-sr">Density values</caption>
            <thead><tr><th>Token</th><th>Comfortable</th><th>Compact</th><th>Use</th></tr></thead>
            <tbody>{DENSITY.map(([t, use]) => <tr key={t}><td><code>{t}</code></td><td><code>{tokenValue(t)}</code></td><td><code>{compactValue(t)}</code></td><td>{use}</td></tr>)}</tbody>
          </table>
        </div>
        <SpecTable rows={[['--ctl-sm', ' '], ['--ctl-md', ' '], ['--ctl-lg', ' '], ['--tap-min', ' ']]} caption="Control heights" sample={false} />
        <div className="doc-demo doc-demo--grid">
          {(['comfortable', 'compact'] as const).map((d) => (
            <div key={d} className="doc-item" data-density={d === 'compact' ? 'compact' : undefined}>
              <div className="doc-work__form">
                <input className="ds-input" placeholder="Campaign name" aria-label={`Campaign name, ${d}`} />
                <div className="ds-tablewrap">
                  <table className="ds-table"><thead><tr><th>Campaign</th><th className="is-num">Views</th></tr></thead><tbody><tr><td><b>Sample launch</b></td><td className="is-num">120K</td></tr><tr><td><b>Sample promo</b></td><td className="is-num">84K</td></tr></tbody></table>
                </div>
              </div>
              <small>{d}</small>
            </div>
          ))}
        </div>
        <Rules items={[
          <>Set compact once, on the page or panel, with <code>data-density=&quot;compact&quot;</code>. Components inside follow.</>,
          <>Anything a finger must hit keeps a 44px area (<code>--tap-min</code>), even when it looks smaller.</>,
        ]} />
      </Section>

      <Section id="assets" flag="Fixed" title="Assets" lead="The wordmark on the backgrounds it may sit on. The files here are placeholders until the final logo files arrive.">
        <div className="doc-logos">
          <div className="doc-logo"><span style={{ background: 'var(--p-white)' }}><img src="/logo-yellow.png" alt="MegaEvolution wordmark on white" /></span><small className="ds-caption">On white · logo-yellow.png</small></div>
          <div className="doc-logo"><span style={{ background: 'var(--p-navy-900)' }}><img src="/logo-yellow-dark.png" alt="MegaEvolution wordmark on navy" /></span><small className="ds-caption">On navy and in dark mode · logo-yellow-dark.png</small></div>
          <div className="doc-logo"><span style={{ background: 'var(--p-yellow-500)' }}><img src="/logo-yellow.png" alt="MegaEvolution wordmark on yellow" /></span><small className="ds-caption">On yellow · needs a final file</small></div>
          <div className="doc-logo"><span style={{ background: 'var(--p-grey-50)' }}><img src="/icon.svg" alt="MegaEvolution app icon" style={{ width: 56 }} /></span><small className="ds-caption">Favicon and app icon · icon.svg</small></div>
        </div>
        <FactTable caption="Logo rules" head={['Rule', 'Value']} rows={[
          ['Smallest width', '120px for the wordmark; 16px for the mark alone'],
          ['Clear space', 'One letter-height on every side'],
          ['Never', 'Recolour, stretch, outline, add a shadow, or place on a photo'],
        ]} />
      </Section>
    </DocFrame>
  )
}
