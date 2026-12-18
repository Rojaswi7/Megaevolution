# MegaEvolution design system: yellow + navy theme

The fixed set of values and basic components for the new theme. Light mode is white + yellow with navy as the ink. Dark mode is navy + yellow.

| What | Where |
|---|---|
| Live reference: every token and component, in light and dark | `/design-system` on the site |
| Tokens as CSS custom properties, one comment per token | `styles/tokens.css` (served at `/design-system/tokens.css`) |
| The same tokens as JSON, resolved for light, dark and compact | `design-system/tokens.json` (served at `/design-system/tokens.json`) |
| Basic components (`ds-*`) | `styles/ds.css` |
| Buttons (`.btn`) and site-wide type and box roles | `styles/system.css` |
| Example work page | `/theme/work` |

## For developers

1. Load `tokens.css`. Light mode is the default. Put `data-mode="dark"` on `<html>` (or any element) for dark, and `data-density="compact"` on a work page for compact.
2. Use semantic tokens only (`--text`, `--surface`, `--border`, `--space-16`, `--r-box`, `--fs-body`). Primitives (`--p-*`) are the raw palette and are not used in screens.
3. Never write a raw colour, size, radius or spacing value in page CSS. If a value is missing, it is added to `tokens.css` and shown on `/design-system`, not written inline.
4. After changing `tokens.css`, run `node scripts/build-tokens-json.mjs`. It rebuilds `tokens.json`, which the reference page reads, so the page cannot drift from the code.
5. To build a typed theme object, read `tokens.json`: each token has `layer` (primitive or semantic), `value` (as written), `light`, and `dark` / `compact` when they differ.

## For AI tools

Give the tool `tokens.json` and these rules:

- Navy is the ink; yellow is the one accent. Yellow is a fill, never text on a light background (use `--accent-text`). A yellow fill carries navy text.
- One idea per section: one short line, one visual, one button. Short phrases with icons, not paragraphs.
- Text is upright. No italics and no underline for emphasis; underlines are for links.
- Buttons and chips are pills. Every box has a 16px corner (`--r-box`). Cards have a hairline and no shadow.
- Buttons start with a verb. Status is a word plus a dot or icon, using: Live, Draft, In review, Awaiting approval, Rejected, Paid, Overdue.
- Landing pages use comfortable density; work pages, tables and dashboards use compact.
- Text contrast is at least 4.5:1; field outlines, icons and focus rings at least 3:1.
- Build only from the twelve basic components. Anything more complex is composed from them.
