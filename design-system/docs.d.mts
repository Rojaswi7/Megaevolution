export type DemoItem = { label: string; html: string }
export type Demo = { title: string; items: readonly DemoItem[]; layout?: 'col' | 'grid'; navy?: boolean }
export type ComponentDoc = {
  id: string; name: string; summary: string; use: string; avoid: string
  spec: readonly (readonly [string, string])[]
  dos: readonly string[]; donts: readonly string[]; a11y: readonly string[]
  demos: readonly Demo[]
}
export const ICON_PATHS: Record<string, string>
export const COMPONENTS: readonly ComponentDoc[]
export function withIcons(html: string): string
export function pretty(html: string): string
