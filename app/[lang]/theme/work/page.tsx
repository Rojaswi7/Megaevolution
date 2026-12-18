// /theme/work — an example work page in the same theme: a filter form, a dense table and a list.
// Sample data only. It shows the theme holds up when a page has to show a lot at once.
import '@/styles/theme.css'
import { pageMeta } from '@/lib/seo'
import { TLink } from '@/components/ui'
import { Icon, Flag } from '@/components/Icon'

type P = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: P) {
  const { lang } = await params
  return pageMeta({ lang, path: '/theme/work', title: 'Example Work Page — Theme', description: 'A form, a table and a list in the MegaEvolution theme, in light and dark mode.', noindex: true })
}

type Status = 'ok' | 'warn' | 'bad' | 'info'
const STATUS_LABEL: Record<Status, string> = { ok: 'Approved', warn: 'Waiting on draft', bad: 'Overdue', info: 'Brief sent' }

// Sample rows — made-up handles and figures.
const ORDERS: { id: string; creator: string; market: string; country: string; platform: string; item: string; status: Status; due: string; views: string }[] = [
  { id: 'S-1042', creator: 'sample.minh', market: 'vn', country: 'Vietnam', platform: 'TikTok', item: '1 video', status: 'ok', due: '12 Dec', views: '120K' },
  { id: 'S-1043', creator: 'sample.linh', market: 'vn', country: 'Vietnam', platform: 'Instagram', item: '2 reels', status: 'warn', due: '14 Dec', views: '—' },
  { id: 'S-1044', creator: 'sample.kenta', market: 'jp', country: 'Japan', platform: 'YouTube', item: '1 short', status: 'info', due: '15 Dec', views: '—' },
  { id: 'S-1045', creator: 'sample.bea', market: 'ph', country: 'Philippines', platform: 'TikTok', item: '1 LIVE', status: 'bad', due: '9 Dec', views: '—' },
  { id: 'S-1046', creator: 'sample.rizky', market: 'id', country: 'Indonesia', platform: 'TikTok', item: '1 video', status: 'ok', due: '11 Dec', views: '84K' },
  { id: 'S-1047', creator: 'sample.yuna', market: 'kr', country: 'Korea', platform: 'Instagram', item: '1 post', status: 'warn', due: '16 Dec', views: '—' },
  { id: 'S-1048', creator: 'sample.nam', market: 'vn', country: 'Vietnam', platform: 'YouTube', item: '1 video', status: 'ok', due: '10 Dec', views: '310K' },
  { id: 'S-1049', creator: 'sample.mali', market: 'th', country: 'Thailand', platform: 'TikTok', item: '2 videos', status: 'info', due: '18 Dec', views: '—' },
]

const ACTIVITY: { who: string; what: string; when: string; status: Status }[] = [
  { who: '@sample.minh', what: 'Final video approved', when: '10 min ago', status: 'ok' },
  { who: '@sample.bea', what: 'LIVE date passed with no upload', when: '2 h ago', status: 'bad' },
  { who: '@sample.linh', what: 'Asked for one more day on the draft', when: '5 h ago', status: 'warn' },
  { who: '@sample.kenta', what: 'Brief opened', when: 'Yesterday', status: 'info' },
  { who: '@sample.rizky', what: 'Video posted, tracking started', when: 'Yesterday', status: 'ok' },
]

export default async function WorkPage({ params }: P) {
  const { lang } = await params
  return (
    <div className="wrap wk">
      <header className="wk-head">
        <div>
          <p className="eyebrow">Example work page · sample data</p>
          <h1 className="wk-title">Campaign orders</h1>
        </div>
        <div className="wk-head__act">
          <TLink lang={lang} to="/design-system" cta="work_to_ds">Design system</TLink>
          <button className="btn btn--dark btn--sm"><Icon name="download" size={14} />Export</button>
          <button className="btn btn--sm"><Icon name="plus" size={14} />New order</button>
        </div>
      </header>

      <ul className="wk-kpis" aria-label="Summary">
        <li><span>Open orders</span><b>8</b></li>
        <li><span>Waiting on you</span><b>2</b></li>
        <li><span>Overdue</span><b>1</b></li>
        <li><span>Posted this month</span><b>3</b></li>
      </ul>

      <div className="wk-grid">
        {/* form */}
        <form className="wk-panel wk-form" aria-label="Filter orders">
          <h2 className="wk-h">Filter</h2>
          <div className="wk-field">
            <label htmlFor="wk-q">Creator or order</label>
            <input id="wk-q" className="wk-input" placeholder="@handle or S-1042" />
          </div>
          <div className="wk-field">
            <label htmlFor="wk-market">Market</label>
            <select id="wk-market" className="wk-input" defaultValue="all">
              <option value="all">All markets</option>
              <option>Vietnam</option><option>Japan</option><option>Korea</option><option>Philippines</option><option>Indonesia</option><option>Thailand</option>
            </select>
          </div>
          <fieldset className="wk-field">
            <legend>Status</legend>
            {(Object.keys(STATUS_LABEL) as Status[]).map((s) => (
              <label key={s} className="wk-check"><input type="checkbox" defaultChecked={s !== 'ok'} />{STATUS_LABEL[s]}</label>
            ))}
          </fieldset>
          <div className="wk-field wk-field--pair">
            <div><label htmlFor="wk-from">Due from</label><input id="wk-from" className="wk-input" type="date" defaultValue="2026-12-01" /></div>
            <div><label htmlFor="wk-to">Due to</label><input id="wk-to" className="wk-input" type="date" defaultValue="2026-12-31" /></div>
          </div>
          <div className="wk-form__act">
            <button type="button" className="btn btn--sm">Apply</button>
            <button type="reset" className="btn btn--dark btn--sm">Reset</button>
          </div>
        </form>

        {/* table */}
        <section className="wk-panel wk-tablepanel" aria-labelledby="wk-orders">
          <div className="wk-panel__head">
            <h2 className="wk-h" id="wk-orders">Orders</h2>
            <span className="wk-count">{ORDERS.length} of {ORDERS.length}</span>
          </div>
          <div className="wk-scroll" tabIndex={0} role="region" aria-label="Orders table">
            <table className="wk-table">
              <thead>
                <tr><th>Order</th><th>Creator</th><th>Market</th><th>Platform</th><th>Deliverable</th><th>Status</th><th>Due</th><th className="is-num">Views</th></tr>
              </thead>
              <tbody>
                {ORDERS.map((o) => (
                  <tr key={o.id}>
                    <td><code>{o.id}</code></td>
                    <td><b>@{o.creator}</b></td>
                    <td><span className="wk-flag"><Flag market={o.market} />{o.country}</span></td>
                    <td>{o.platform}</td>
                    <td>{o.item}</td>
                    <td><span className={`tm-tag tm-tag--${o.status}`}>{STATUS_LABEL[o.status]}</span></td>
                    <td>{o.due}</td>
                    <td className="is-num">{o.views}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* list */}
        <section className="wk-panel" aria-labelledby="wk-activity">
          <h2 className="wk-h" id="wk-activity">Activity</h2>
          <ul className="wk-list">
            {ACTIVITY.map((a) => (
              <li key={a.who + a.when}>
                <i className={`wk-dot wk-dot--${a.status}`} aria-hidden="true" />
                <span><b>{a.who}</b>{a.what}</span>
                <time>{a.when}</time>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}
