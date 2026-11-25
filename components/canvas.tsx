// Building blocks for the canvas layout (Pattern A v2): every page is a stack of rounded
// canvases. A canvas opens with CvHead and usually closes with CvCta.
import Link from 'next/link'
import { href } from '@/data/site'
import { Arrow } from './Icon'

type Tone = 'navy' | 'white' | 'ice'

export function Canvas({ tone = 'white', id, label, tight, className = '', children }: { tone?: Tone; id?: string; label?: string; tight?: boolean; className?: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-label={label} className={`cv ${tone !== 'white' ? `cv--${tone}` : ''} ${tight ? 'cv--tight' : ''} ${className}`.replace(/\s+/g, ' ').trim()}>
      <div className="cv__in">{children}</div>
    </section>
  )
}

/** Two canvases side by side (navy story on the left, white detail on the right in the reference). */
export function CanvasSplit({ children, id }: { children: React.ReactNode; id?: string }) {
  return <div className="cv--split" id={id}>{children}</div>
}

/** Eyebrow, two-line heading ("Bold line|italic line") and an optional note on the right. */
export function CvHead({ eyebrow, title, as: H = 'h2', children, solo }: { eyebrow?: string; title: string; as?: 'h1' | 'h2'; children?: React.ReactNode; solo?: boolean }) {
  const [a, b] = title.split('|')
  return (
    <div className={`cv-head ${solo || !children ? 'cv-head--solo' : ''}`}>
      <div>
        {eyebrow ? <p className="cv-k">{eyebrow}</p> : null}
        <H>{a}{b ? <span className="it">{b}</span> : null}</H>
      </div>
      {children ? <div className="cv-head__note">{children}</div> : null}
    </div>
  )
}

/** Pill button with the round arrow. `dark` gives the navy version used on white canvases. */
export function ArrowCta({ lang, to, cta, children, dark, ghost, size }: { lang: string; to: string; cta: string; children: React.ReactNode; dark?: boolean; ghost?: boolean; size?: 'sm' | 'lg' }) {
  const cls = ['btn', dark && 'btn--dark', ghost && 'btn--ghost', size && `btn--${size}`].filter(Boolean).join(' ')
  return <Link href={href(lang, to)} className={cls} data-cta={cta} prefetch={false}>{children}{ghost ? null : <Arrow />}</Link>
}

/** The row that closes a canvas: one button and a short line of reassurance. */
export function CvCta({ lang, to, cta, label, note, dark, center }: { lang: string; to: string; cta: string; label: string; note?: string; dark?: boolean; center?: boolean }) {
  return (
    <div className={`cv-cta ${center ? 'cv-cta--center' : ''}`}>
      <ArrowCta lang={lang} to={to} cta={cta} dark={dark}>{label}</ArrowCta>
      {note ? <p>{note}</p> : null}
    </div>
  )
}
