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
const SPACE = ['--space-2', '--space-4', '--space-6', '--space-8', '--space-10', '--space-12', '--space-14', '--space-16', '--space-20', '--space-24', '--space-28', '--space-32', '--space-40', '--space-48', '--space-56', '--space-64', '--space-80', '--space-96', '--space-112', '--space-144']
const TYPE: [string, string][] = [['--fs-title', 'Page title'], ['--fs-section', 'Section title'], ['--fs-head', 'Large heading in a section'], ['--fs-head-sm', 'Small heading, big figure'], ['--fs-card-lg', 'Large card title'], ['--fs-card', 'Card title'], ['--fs-lede', 'Lead paragraph'], ['--fs-body', 'Body'], ['--fs-small', 'Secondary copy, buttons, table cells'], ['--fs-note', 'Helper text, chips'], ['--fs-caption', 'Captions, meta'], ['--fs-label', 'Small caps labels'], ['--fs-micro', 'Badges on media']]
const RADII: [string, string][] = [['--r-hair', 'Bars, ticks'], ['--r-xs', 'Tags, small badges'], ['--r-control', 'Inputs, small tiles'], ['--r-box', 'Every card, panel, photo tile and block'], ['--r-pill', 'Buttons, chips']]
const ROLES: [string, string][] = [['--sec-gap', 'Between sections'], ['--hdr-gap', 'Section title to content'], ['--card-pad', 'Inside cards'], ['--stack', 'Between items in a card'], ['--page-top', 'Breadcrumbs to page header'], ['--title-gap', 'Eyebrow to title']]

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
        <h3 className="tm-h">Spacing scale (the only paddings, margins and gaps)</h3>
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
