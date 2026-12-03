// The semantic tokens and the basic components, drawn once per mode on /theme.
import Swatch from './Swatch'
import { Arrow, Icon } from '../Icon'

const SEMANTIC: [string, string][] = [
  ['--bg', 'The page'],
  ['--surface', 'Sections and cards'],
  ['--surface-raised', 'Tinted blocks, table heads'],
  ['--text', 'Headings and main text'],
  ['--text-muted', 'Body copy'],
  ['--text-subtle', 'Captions and labels'],
  ['--border', 'Hairlines'],
  ['--border-strong', 'Input and control outlines'],
  ['--accent', 'The yellow: fills only'],
  ['--accent-hover', 'Pressed or hovered yellow'],
  ['--on-accent', 'Text on yellow'],
  ['--btn-primary-bg', 'Primary button'],
  ['--btn-secondary-bg', 'Secondary button'],
  ['--input-bg', 'Input fill'],
  ['--ok-bg', 'Status: done'],
  ['--warn-bg', 'Status: waiting'],
  ['--bad-bg', 'Status: problem'],
  ['--info-bg', 'Status: note'],
]

export default function ThemeSheet({ mode }: { mode: 'light' | 'dark' }) {
  return (
    <section className="tm-pane" data-mode={mode} aria-label={`${mode} mode`}>
      <p className="tm-pane__k">{mode === 'light' ? 'Light mode · white + yellow' : 'Dark mode · black + yellow'}</p>

      <h3 className="tm-h">Semantic colours</h3>
      <ul className="tm-grid">{SEMANTIC.map(([n, note]) => <Swatch key={n} name={n} note={note} />)}</ul>

      <h3 className="tm-h">Shadows</h3>
      <ul className="tm-grid">
        <Swatch name="--shadow-card" kind="shadow" note="The one card shadow" />
        <Swatch name="--shadow-modal" kind="shadow" note="The one modal shadow" />
      </ul>

      <h3 className="tm-h">Buttons</h3>
      <div className="tm-row">
        <button className="btn btn--lg">Primary<Arrow size={15} /></button>
        <button className="btn">Primary</button>
        <button className="btn btn--sm">Primary</button>
      </div>
      <div className="tm-row">
        <button className="btn btn--dark btn--lg">Secondary<Arrow size={15} /></button>
        <button className="btn btn--dark">Secondary</button>
        <button className="btn btn--dark btn--sm">Secondary</button>
      </div>

      <h3 className="tm-h">Input</h3>
      <div className="tm-stack">
        <label className="tm-label" htmlFor={`tm-in-${mode}`}>Work email</label>
        <input id={`tm-in-${mode}`} className="input" placeholder="you@brand.com" />
        <label className="tm-check"><input type="checkbox" defaultChecked /> Send me the monthly market report</label>
      </div>

      <h3 className="tm-h">Tags</h3>
      <div className="tm-row">
        <span className="tm-tag">Neutral</span>
        <span className="tm-tag tm-tag--accent">Accent</span>
        <span className="tm-tag tm-tag--ok">Approved</span>
        <span className="tm-tag tm-tag--warn">Waiting</span>
        <span className="tm-tag tm-tag--bad">Overdue</span>
        <span className="tm-tag tm-tag--info">Draft</span>
      </div>

      <h3 className="tm-h">Cards</h3>
      <div className="tm-cards">
        <article className="tm-card">
          <h4>Card</h4>
          <p>Surface with a hairline. The default box.</p>
        </article>
        <article className="tm-card tm-card--raised">
          <h4>Raised card</h4>
          <p>Surface with the one card shadow. For things that float.</p>
        </article>
        <article className="tm-card tm-card--tint">
          <h4>Tinted block</h4>
          <p>The raised surface colour, no outline.</p>
        </article>
      </div>

      <h3 className="tm-h">Table row</h3>
      <div className="tm-tablewrap">
        <table className="tm-table">
          <thead><tr><th>Creator</th><th>Market</th><th>Status</th><th className="is-num">Views</th></tr></thead>
          <tbody>
            <tr><td><b>@sample.creator</b></td><td>Vietnam</td><td><span className="tm-tag tm-tag--ok"><Icon name="check" size={12} />Approved</span></td><td className="is-num">120K</td></tr>
            <tr><td><b>@sample.two</b></td><td>Japan</td><td><span className="tm-tag tm-tag--warn">Waiting</span></td><td className="is-num">84K</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  )
}
