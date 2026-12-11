// Hero backdrop: a slowly drifting wall of creator photos that fills the whole hero. The glass panel and
// the glass nav sit on top of it and bend it at their edges. Placeholder stock photos until real campaign
// media is supplied. Decorative, so it is hidden from assistive tech.
const COLUMNS = [
  ['c13', 'p2', 'c7', 'p9'],
  ['p5', 'c4', 'p11', 'c9'],
  ['c6', 'p1', 'c12', 'p7'],
  ['p10', 'c8', 'p3', 'c14'],
  ['c5', 'p6', 'c11', 'p12'],
  ['p4', 'c7', 'p8', 'c13'],
  ['c9', 'p2', 'c4', 'p5'],
  ['p7', 'c12', 'p1', 'c6'],
]

export default function HeroWall() {
  return (
    <div className="lgw" aria-hidden="true">
      {COLUMNS.map((col, i) => (
        <div key={i} className={`lgw__col lgw__col--${i % 2 ? 'down' : 'up'}`}>
          {[...col, ...col].map((id, j) => <img key={j} src={`/sample/${id}.jpg`} alt="" decoding="async" />)}
        </div>
      ))}
    </div>
  )
}
