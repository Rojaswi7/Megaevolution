# Decisions

| Decision | Why |
|---|---|
| The design system is two files that name no page | Page layouts will be rebuilt one by one. The system has to survive that unchanged |
| Every component class starts with `ds-` | Old and new pages can sit side by side while layouts are replaced |
| Light mode is white + yellow with navy as the ink | Agreed by the team; yellow replaced lime after the accent survey of 28 Nov 2026 |
| Dark mode is black + yellow | Decided by the product owner on 18 Dec 2026. The theme brief had listed navy + yellow; black + yellow was the other option and is the one in use |
| Brand yellow `#ffd12e`, brand navy `#0e0d39` | Taken from the website revamp |
| Yellow is never text on a light background | It measures 1.5:1 on white. `--accent-text` (`#8a6500`) measures 5.3:1 |
| The default button is yellow with navy text | It is the revamp's main action; navy on yellow measures 12.7:1 |
| One 16px corner for every box | The revamp had 44 different radii. One value removes the judgement call |
| Thirteen type sizes | The revamp had 152 different sizes. Thirteen cover every use found |
| Twenty spacing steps named by pixel value | `--space-16` needs no lookup |
| No italics and no underline for emphasis | Team review: upright text reads more easily. Underlines mean "link" |
| Cards are flat with a hairline | Minimal, Wise-like structure. Shadows only for things that float |
| Field outlines are darker than other outlines | A control's boundary must reach 3:1. Navy at 50% measures 3.6:1 |
| Disabled controls use disabled colours, not opacity | Opacity on a yellow button reads as a lighter yellow button |
| Two densities set by one attribute | The same components serve landing pages and work pages |
| Small controls keep a 44px tap area | Chips (32px) and small buttons (36px) stay easy to hit on phones without growing |
| Four media shapes | Mixed photo shapes were the main source of uneven grids |
| Layout is guidance, not part of the system | Only the content width, side padding and breakpoints are fixed |
| Token names follow the revamp code (`--text`, `--surface`) | They were already in use. `tokens.json` carries the brief's role names too |
| Font is Poppins | It is what the revamp uses. Open point: the product today uses Kumbh Sans and DM Sans |

## Open points

- **Font.** Keep Poppins, or use the product's Kumbh Sans and DM Sans. Sizes, weights and line heights stay the same either way.
- **Full palettes.** The brief asks for about ten shades per colour. Only the shades in use are defined.
- **Blue.** The info status uses violet. The brief lists a blue palette.
- **Final logo files**, including the mark on yellow.
- **Complete icon set.** Thirteen icons ship with the system; the product's full set must follow the same grid and stroke.
