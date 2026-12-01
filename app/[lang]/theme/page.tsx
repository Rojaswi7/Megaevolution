// /theme — every design token and basic component, in light and dark side by side.
// The values live in styles/tokens.css; this page only reads them.
import '@/styles/theme.css'
import { pageMeta } from '@/lib/seo'
import { TLink } from '@/components/ui'
import Swatch from '@/components/theme/Swatch'
import ThemeSheet from '@/components/theme/ThemeSheet'

type P = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: P) {
  const { lang } = await params
  return pageMeta({ lang, path: '/theme', title: 'Theme — Design Tokens and Components', description: 'The MegaEvolution design tokens and basic components in light and dark mode.', noindex: true })
}

const COLOURS = {
  Yellow: ['--p-yellow-100', '--p-yellow-400', '--p-yellow-500', '--p-yellow-600', '--p-yellow-800', '--p-yellow-900'],
  Navy: ['--p-navy-900', '--p-navy-800', '--p-navy-600', '--p-navy-500'],
  'Light neutrals': ['--p-white', '--p-grey-50', '--p-grey-100', '--p-grey-200'],
  'Dark neutrals': ['--p-black', '--p-ink-950', '--p-ink-900', '--p-ink-800', '--p-ink-700', '--p-ink-600', '--p-ink-300', '--p-ink-200'],
  Status: ['--p-green-700', '--p-green-100', '--p-amber-700', '--p-amber-100', '--p-red-700', '--p-red-100', '--p-violet-800', '--p-violet-100'],
}
const SPACE = ['--p-space-1', '--p-space-2', '--p-space-3', '--p-space-4', '--p-space-5', '--p-space-6', '--p-space-8', '--p-space-10', '--p-space-14', '--p-space-20', '--p-space-28']
const TYPE: [string, string][] = [['--fs-title', 'Page title'], ['--fs-section', 'Section title'], ['--fs-card-lg', 'Large card title'], ['--fs-card', 'Card title'], ['--fs-lede', 'Lead paragraph'], ['--fs-body', 'Body'], ['--fs-small', 'Small'], ['--fs-label', 'Label']]
const RADII: [string, string][] = [['--r-control', 'Inputs, small tiles'], ['--r-tile', 'Tiles'], ['--r-card', 'Cards'], ['--r-panel', 'Panels'], ['--r-pill', 'Buttons, chips']]
const ROLES: [string, string][] = [['--sec-gap', 'Between sections'], ['--hdr-gap', 'Section title to content'], ['--card-pad', 'Inside cards'], ['--stack', 'Between items in a card']]

export default async function ThemePage({ params }: P) {
  const { lang } = await params
  return (
    <div className="wrap tm">
      <header className="tm-head">
        <p className="eyebrow">Theme v3</p>
        <h1 className="h1">Tokens and <span className="it">components.</span></h1>
        <p className="lede">Two layers: primitives hold raw values, semantic tokens say what a value is for. Components use semantic tokens only. Everything is in <code>styles/tokens.css</code>.</p>
        <TLink lang={lang} to="/theme/work" cta="theme_to_work">See the example work page</TLink>
      </header>

      <section className="tm-sec">
        <h2 className="h2">Semantic tokens and components</h2>
        <div className="tm-panes">
          <ThemeSheet mode="light" />
          <ThemeSheet mode="dark" />
        </div>
      </section>

      <section className="tm-sec">
        <h2 className="h2">Primitives</h2>
        <p className="tm-note">Raw values. Use these only for exceptions.</p>
        {Object.entries(COLOURS).map(([group, names]) => (
          <div key={group}>
            <h3 className="tm-h">{group}</h3>
            <ul className="tm-grid">{names.map((n) => <Swatch key={n} name={n} />)}</ul>
          </div>
        ))}
        <h3 className="tm-h">Spacing scale</h3>
        <ul className="tm-list">{SPACE.map((n) => <Swatch key={n} name={n} kind="space" />)}</ul>
      </section>

      <section className="tm-sec">
        <h2 className="h2">Type, radius and spacing roles</h2>
        <h3 className="tm-h">Type sizes</h3>
        <ul className="tm-list">{TYPE.map(([n, note]) => <Swatch key={n} name={n} kind="type" note={note} />)}</ul>
        <h3 className="tm-h">Radii</h3>
        <ul className="tm-grid">{RADII.map(([n, note]) => <Swatch key={n} name={n} kind="radius" note={note} />)}</ul>
        <h3 className="tm-h">Spacing roles</h3>
        <ul className="tm-grid">{ROLES.map(([n, note]) => <Swatch key={n} name={n} kind="space" note={note} />)}</ul>
      </section>
    </div>
  )
}
