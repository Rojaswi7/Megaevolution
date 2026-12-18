# MegaEvolution design system: yellow + navy theme

This folder is the whole design system. It does not know about any page. Page layouts are built from it and can change; the system stays.

Light mode is white + yellow with navy as the ink. Dark mode is black + yellow.

## Files

| File | What it is |
|---|---|
| `tokens.css` | Every token as a CSS custom property, light and dark, one comment per token |
| `tokens.json` | The same tokens resolved for light, dark and compact, plus the theme brief's role name (generated) |
| `components.css` | The 21 basic components. Every class starts with `ds-`. Needs `tokens.css` and nothing else |
| `docs.mjs` | Per component: purpose, measurements, rules, and the HTML of every example |
| `manifest.json` | The list of files and components (generated) |
| `decisions.md` | Each decision and why |

Generated copies are served by the site under `/ds/`, including `/ds/standalone.html`, which draws every component with the two CSS files alone. The reference pages are at `/design-system`.

## What is fixed and what is not

- **Fixed:** the tokens, the components with their sizes and states, and the voice rules.
- **Not fixed:** layout. Columns, section order, what sits beside what. Each page decides, using the spacing steps and breakpoints.

A page never writes a raw colour, size, radius or spacing value, and never restyles a component. If something is missing, it is added here first.

## For developers

1. Load `tokens.css`, then `components.css`. Light is the default. Set `data-mode="dark"` on `<html>` or any element for dark, and `data-density="compact"` on work pages.
2. Put `class="ds-base"` on the body, or set `font-family: var(--sans)` yourself. The font is Poppins 400, 500, 600.
3. Use semantic tokens only (`--text`, `--surface`, `--border`, `--space-16`, `--r-box`, `--fs-body`). Primitives (`--p-*`) are the raw palette.
4. Old and new pages can live side by side: the system only styles classes that start with `ds-`.
5. For a typed theme object, read `tokens.json`. Each token has `layer`, `value` (as written), `light`, and `dark` / `compact` where they differ, plus `role` (the brief's name) and `use`.
6. After changing `tokens.css`, `components.css` or `docs.mjs`, run `node scripts/build-design-system.mjs`.

`is-hover`, `is-pressed` and `is-focus` exist only so documentation can show a state at rest. Real states come from the browser. `is-selected`, `is-error`, `is-loading` and `is-disabled` are set by code.

## For AI tools

Give the tool `tokens.json`, `components.css` and `docs.mjs`, and these rules:

- Build only from the 21 components and the tokens. Decide layout freely; decide nothing else.
- Navy is the ink; yellow is the one accent, used as a fill. Yellow is never text on a light background. A yellow fill carries navy text.
- One primary (yellow) button per view. Buttons start with a verb.
- Text is upright, one weight per heading. Underlines are for links only.
- Buttons, chips and badges are pills. Every box has a 16px corner. Cards have a hairline and no shadow.
- A status is a fixed word plus a dot or icon: Live, Draft, In review, Awaiting approval, Rejected, Paid, Overdue.
- Landing pages are comfortable; work pages, tables and dashboards are compact.
- Every list has a loading and an empty state; every error says how to fix it.
- Text contrast at least 4.5:1; field outlines, icons and focus rings at least 3:1.

## Naming note

The theme brief calls the navy button "primary" and the yellow one "accent". In this code the yellow button is the default `.ds-btn` and the navy one is `.ds-btn--dark`. `tokens.json` carries the brief's names in `role`.
