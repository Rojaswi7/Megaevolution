// Reads design-system/tokens.json (built from design-system/tokens.css) for the /design-system pages.
import data from '@/design-system/tokens.json'

export type Mode = 'light' | 'dark'
type Token = { layer: string; value: string; light: string; dark?: string; compact?: string; role?: string; use?: string }
const TOKENS: Record<string, Token> = data.tokens
export const TOKEN_COUNT = data.count

export function tokenValue(name: string, mode: Mode = 'light'): string {
  const t = TOKENS[name]
  if (!t) return ''
  return mode === 'dark' ? t.dark ?? t.light : t.light
}
export const compactValue = (name: string): string => TOKENS[name]?.compact ?? tokenValue(name)
export const tokenUse = (name: string): string => TOKENS[name]?.use ?? ''
export const tokenRole = (name: string): string => TOKENS[name]?.role ?? ''
export const primitives = (prefix: string): string[] => Object.keys(TOKENS).filter((n) => n.startsWith(prefix))
export const rolePairs = (): [string, string][] => Object.entries(TOKENS).filter(([, t]) => t.role).map(([n, t]) => [n, t.role ?? ''])

type Rgba = [number, number, number, number]
function parse(colour: string): Rgba | null {
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(colour.trim())
  if (hex) {
    const h = hex[1].length === 3 ? hex[1].replace(/./g, '$&$&') : hex[1]
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), 1]
  }
  const rgb = /^rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)\s*(?:[/,]\s*([\d.]+))?\s*\)$/.exec(colour.trim())
  return rgb ? [Number(rgb[1]), Number(rgb[2]), Number(rgb[3]), rgb[4] === undefined ? 1 : Number(rgb[4])] : null
}
const over = (fg: Rgba, bg: Rgba): Rgba => {
  const mix = (i: 0 | 1 | 2) => fg[i] * fg[3] + bg[i] * (1 - fg[3])
  return [mix(0), mix(1), mix(2), 1]
}
function luminance([r, g, b]: Rgba): number {
  const c = [r, g, b].map((v) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4 })
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
}
/** WCAG contrast of one token on another, in the given mode. A see-through colour is laid over the background first. */
export function contrast(fgToken: string, bgToken: string, mode: Mode): number | null {
  const page = parse(tokenValue('--bg', mode))
  const bgRaw = parse(tokenValue(bgToken, mode))
  const fgRaw = parse(tokenValue(fgToken, mode))
  if (!page || !bgRaw || !fgRaw) return null
  const bg = over(bgRaw, page)
  const a = luminance(over(fgRaw, bg)), b = luminance(bg)
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}
