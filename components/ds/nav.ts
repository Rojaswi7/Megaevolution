// The four reference pages and the sections on each.
import { COMPONENTS } from '@/design-system/docs.mjs'

export type DocPage = { path: string; label: string; sections: readonly (readonly [string, string])[] }

export const DOC_PAGES: readonly DocPage[] = [
  { path: '/design-system', label: 'Overview', sections: [['fixed', 'What is fixed'], ['plan', 'How it is used'], ['principles', 'Principles'], ['voice', 'Voice and copy'], ['files', 'Files'], ['names', 'Token names']] },
  { path: '/design-system/foundations', label: 'Foundations', sections: [['colors', 'Colors'], ['typography', 'Typography'], ['spacing', 'Spacing'], ['radius', 'Corner radius'], ['shadows', 'Shadows'], ['border', 'Border'], ['motion', 'Duration and easing'], ['layer', 'Layer'], ['opacity', 'Opacity'], ['icon', 'Icon'], ['media', 'Media shapes'], ['density', 'Density'], ['assets', 'Assets']] },
  { path: '/design-system/components', label: 'Components', sections: COMPONENTS.map((c) => [c.id, c.name] as const) },
  { path: '/design-system/guidance', label: 'Guidance', sections: [['layout', 'Layout'], ['recipe', 'Building a page'], ['checklist', 'Checklist'], ['examples', 'Examples']] },
]
