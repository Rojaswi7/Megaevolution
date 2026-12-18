// Documentation data for the 21 components: what each is for, its measurements, its rules, and the
// exact HTML of every example. The reference pages and standalone.html are both drawn from this file,
// so the code shown is always the code rendered.
// {{name size}} stands for an icon and is replaced by an inline <svg class="ds-icon">.

export const ICON_PATHS = {
  search: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM20 20l-4-4',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  chevron: 'M6 9l6 6 6-6',
  close: 'M6 6l12 12M18 6 6 18',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  bookmark: 'M7 4h10v16l-5-3.6L7 20V4Z',
  inbox: 'M4 13l2.5-8h11L20 13v6H4v-6ZM4 13h5l1 2.5h4l1-2.5h5',
  users: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20a6.5 6.5 0 0 1 13 0M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.5a6.5 6.5 0 0 1 3.5 5.5',
  film: 'M4 5h16v14H4V5ZM8 5v14M16 5v14M4 9.5h4M4 14.5h4M16 9.5h4M16 14.5h4',
  clock: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM12 8v4.5l3 1.8',
  shield: 'M12 3l7 3v5c0 4.6-2.9 8.3-7 10-4.1-1.7-7-5.4-7-10V6l7-3ZM9 12l2.2 2.2L15 10.5',
  bell: 'M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15L6 16ZM10 20a2 2 0 0 0 4 0',
  play: 'M8 5.5v13l11-6.5-11-6.5Z',
}

/** Replace {{name size}} with the inline SVG. */
export function withIcons(html) {
  return html.replace(/\{\{(\w+) (\d+)\}\}/g, (m, name, size) => `<svg class="ds-icon" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON_PATHS[name] || ''}"/></svg>`)
}

const states = (make, list) => list.map(([label, cls, attrs = '']) => ({ label, html: make(cls ? ' ' + cls : '', attrs) }))
const SIX = [['Rest', ''], ['Hover', 'is-hover'], ['Pressed', 'is-pressed'], ['Focus', 'is-focus'], ['Disabled', '', ' disabled'], ['Loading', 'is-loading', ' aria-busy="true"']]
const check = '<span class="ds-opt__box">{{check 14}}</span>'

export const COMPONENTS = [
  {
    id: 'button', name: 'Button',
    summary: 'Starts an action. One pill shape in six looks and three sizes.',
    use: 'Any action the person takes: submit, create, book, save, delete.',
    avoid: 'Going to another page from running text (use a link). Switching views (use tabs or a segmented control).',
    spec: [
      ['Shape', 'Pill, --r-pill'],
      ['Height', 'Large 50px (--ctl-lg) · default 44px (--ctl-md) · small 36px (--ctl-sm)'],
      ['Side padding', 'Large 28px · default 24px · small 16px · text look 12px'],
      ['Label', '16px weight 600 (large, default) · 13px weight 600 (small)'],
      ['Icon', '16px after the label, 8px gap (6px on small)'],
      ['Icon only', 'Square: width equals height; 18px icon'],
      ['Primary', 'Fill --btn-primary-bg, label --btn-primary-text; hover --btn-primary-hover; pressed --btn-primary-pressed'],
      ['Dark', 'Fill --btn-secondary-bg, label --btn-secondary-text; hover and pressed one step lighter'],
      ['Outline', 'No fill, 1.5px --border-strong outline; hover fill --surface-hover and outline --text'],
      ['Text', 'No fill, no outline; hover fill --surface-hover'],
      ['Danger', 'Fill --fill-danger, label --on-danger; hover --fill-danger-hover'],
      ['White', 'White fill, navy label. Only on a navy block or a photo'],
      ['Focus', '2px --focus-ring outline, 2px away'],
      ['Disabled', 'Fill --fill-disabled, label --text-disabled, not clickable'],
      ['Loading', '16px spinner before the label; the label stays; not clickable'],
      ['Motion', 'Colour change in --dur-fast (120ms)'],
    ],
    dos: ['One primary button per view.', 'Start the label with a verb: "Book a call", "Create campaign".', 'Put the main action last (on the right) in a row of buttons.'],
    donts: ['Two yellow buttons side by side.', 'Labels like "OK", "Submit" or "Click here".', 'A danger button for anything that can be undone.'],
    a11y: ['Use a real <button> (or <a> when it goes to a page).', 'An icon-only button needs aria-label.', 'While loading set aria-busy="true"; when disabled use the disabled attribute.', 'The small size keeps a 44px tap area through an invisible extension.'],
    demos: [
      { title: 'Primary · .ds-btn', items: states((c, a) => `<button type="button" class="ds-btn${c}"${a}>Book a call</button>`, SIX) },
      { title: 'Dark · .ds-btn--dark', items: states((c, a) => `<button type="button" class="ds-btn ds-btn--dark${c}"${a}>Book a call</button>`, SIX) },
      { title: 'Outline · .ds-btn--outline', items: states((c, a) => `<button type="button" class="ds-btn ds-btn--outline${c}"${a}>See pricing</button>`, SIX) },
      { title: 'Text · .ds-btn--text', items: states((c, a) => `<button type="button" class="ds-btn ds-btn--text${c}"${a}>Skip for now</button>`, SIX) },
      { title: 'Danger · .ds-btn--danger', items: states((c, a) => `<button type="button" class="ds-btn ds-btn--danger${c}"${a}>Delete draft</button>`, SIX) },
      { title: 'Sizes and icons', items: [
        { label: 'Large · 50px', html: '<button type="button" class="ds-btn ds-btn--lg">Create campaign{{arrow 16}}</button>' },
        { label: 'Default · 44px', html: '<button type="button" class="ds-btn">Create campaign{{arrow 16}}</button>' },
        { label: 'Small · 36px', html: '<button type="button" class="ds-btn ds-btn--sm">Create campaign</button>' },
        { label: 'Icon only', html: '<button type="button" class="ds-btn ds-btn--outline ds-btn--icon" aria-label="Save">{{bookmark 18}}</button>' },
        { label: 'Full width · .ds-btn--block', html: '<button type="button" class="ds-btn ds-btn--block" style="min-width:200px">Continue</button>' },
      ] },
      { title: 'On a navy block', navy: true, items: [
        { label: 'Primary stays yellow', html: '<button type="button" class="ds-btn">Book a call</button>' },
        { label: 'White', html: '<button type="button" class="ds-btn ds-btn--white">See pricing</button>' },
        { label: 'Outline', html: '<button type="button" class="ds-btn ds-btn--outline">Learn more</button>' },
      ] },
    ],
  },
  {
    id: 'field', name: 'Text field',
    summary: 'One line of typed input, or several with the text area. Label above, help or error below.',
    use: 'Names, emails, numbers, search, short and long free text.',
    avoid: 'Choosing from a known list (use a select, radio or chips).',
    spec: [
      ['Label', '13px weight 600, --text; 6px above the field. Optional fields say "(optional)" in --text-subtle'],
      ['Height', '--ctl-h: 44px, or 36px in compact density'],
      ['Padding', '14px sides; 40px on the left with a leading icon'],
      ['Corner', '--r-control, 10px'],
      ['Fill and outline', '--input-bg with a 1px --input-border outline (3.6:1 light, 4.5:1 dark)'],
      ['Text', '14px --input-text; placeholder --text-placeholder'],
      ['Help text', '12px --text-subtle, 6px below the field'],
      ['Hover', 'Outline turns to --text'],
      ['Focus', '2px inside outline in --focus-ring'],
      ['Error', '1.5px --border-danger outline; message in --bad with a 12px icon'],
      ['Disabled', 'Fill --fill-disabled, text --text-disabled, no outline'],
      ['Text area', '96px minimum height; 12px top and bottom padding; resizes downward only'],
    ],
    dos: ['Always show a label; a placeholder is an example, not a label.', 'Say how to fix the error: "Enter a work email, like name@brand.com".', 'Check a field when the person leaves it, not on every key.'],
    donts: ['Red outline with no message.', 'Placeholder text as the only label.', 'Asking for information that is not needed.'],
    a11y: ['Tie the label to the field with for and id.', 'On error set aria-invalid="true" and point aria-describedby at the message.', 'Help text is tied with aria-describedby too.'],
    demos: [
      { title: 'States', layout: 'grid', items: [
        { label: 'Rest', html: '<div class="ds-field"><label class="ds-field__label" for="f-rest">Work email</label><input class="ds-input" id="f-rest" type="email" placeholder="name@brand.com" aria-describedby="f-rest-h"><p class="ds-field__help" id="f-rest-h">We reply within one working day.</p></div>' },
        { label: 'Hover', html: '<div class="ds-field"><label class="ds-field__label" for="f-hover">Work email</label><input class="ds-input is-hover" id="f-hover" type="email" placeholder="name@brand.com"></div>' },
        { label: 'Focus', html: '<div class="ds-field"><label class="ds-field__label" for="f-focus">Work email</label><input class="ds-input is-focus" id="f-focus" type="email" value="sample@brand.com"></div>' },
        { label: 'Error', html: '<div class="ds-field"><label class="ds-field__label" for="f-err">Work email</label><input class="ds-input" id="f-err" type="email" value="sample@" aria-invalid="true" aria-describedby="f-err-m"><p class="ds-field__help ds-field__help--error" id="f-err-m">{{close 12}}Enter a work email, like name@brand.com</p></div>' },
        { label: 'Disabled', html: '<div class="ds-field"><label class="ds-field__label" for="f-dis">Work email</label><input class="ds-input" id="f-dis" type="email" placeholder="name@brand.com" disabled></div>' },
        { label: 'With icon and hint', html: '<div class="ds-field"><label class="ds-field__label" for="f-search">Search</label><span class="ds-affix">{{search 16}}<input class="ds-input" id="f-search" type="search" placeholder="Search creators"><span class="ds-affix__end">⌘K</span></span></div>' },
        { label: 'Optional', html: '<div class="ds-field"><label class="ds-field__label" for="f-opt">Company <i>(optional)</i></label><input class="ds-input" id="f-opt" type="text"></div>' },
        { label: 'Text area', html: '<div class="ds-field"><label class="ds-field__label" for="f-area">Brief</label><textarea class="ds-textarea" id="f-area" placeholder="What is the campaign about?"></textarea></div>' },
      ] },
    ],
  },
  {
    id: 'select', name: 'Select and menu',
    summary: 'Pick one value from a list. Closed it looks like a field; open it shows a raised menu.',
    use: 'Five or more options, or when space is tight.',
    avoid: 'Two to four options that fit on screen (use radios, chips or a segmented control).',
    spec: [
      ['Closed', 'Same height, padding, corner and outline as the text field; 16px chevron on the right in --text-subtle'],
      ['Menu', '--surface, 16px corner, 6px padding, level 2 shadow (--shadow-raised) plus a hairline'],
      ['Menu item', '36px tall, 10px side padding, 10px corner, 14px text; 2px between items'],
      ['Item hover', '--surface-hover'],
      ['Item selected', '--surface-selected, weight 600, 16px check on the right'],
      ['Item disabled', '--text-disabled, no hover'],
      ['Layer', '--z-dropdown (70)'],
      ['Motion', 'Opens in --dur-base with --ease-enter'],
    ],
    dos: ['Show the current value when closed.', 'Order options the way people expect: most used first, or A to Z.'],
    donts: ['A placeholder option like "Select…" once a value is chosen.', 'More than about ten options without a search field.'],
    a11y: ['A native <select> may take the .ds-select class.', 'A custom one uses role="listbox" and role="option" with aria-selected, opens with Enter or Space, moves with the arrow keys and closes with Escape.'],
    demos: [
      { title: 'Closed and open', layout: 'grid', items: [
        { label: 'Closed', html: '<div class="ds-field"><span class="ds-field__label" id="s-l1">Market</span><button type="button" class="ds-select" aria-haspopup="listbox" aria-labelledby="s-l1">Vietnam{{chevron 16}}</button></div>' },
        { label: 'Open: selected, hover, rest, disabled', html: '<div class="ds-field"><span class="ds-field__label" id="s-l2">Market</span><button type="button" class="ds-select is-focus" aria-haspopup="listbox" aria-expanded="true" aria-labelledby="s-l2">Vietnam{{chevron 16}}</button><ul class="ds-menu" role="listbox" aria-labelledby="s-l2"><li role="option" aria-selected="true">Vietnam{{check 16}}</li><li role="option" aria-selected="false" class="is-hover">Japan</li><li role="option" aria-selected="false">Korea</li><li role="option" aria-selected="false" aria-disabled="true">Brazil (soon)</li></ul></div>' },
        { label: 'Error', html: '<div class="ds-field"><span class="ds-field__label" id="s-l3">Market</span><button type="button" class="ds-select is-error" aria-haspopup="listbox" aria-labelledby="s-l3">Choose a market{{chevron 16}}</button><p class="ds-field__help ds-field__help--error">{{close 12}}Choose a market to continue</p></div>' },
        { label: 'Disabled', html: '<div class="ds-field"><span class="ds-field__label" id="s-l4">Market</span><button type="button" class="ds-select" aria-labelledby="s-l4" disabled>Vietnam{{chevron 16}}</button></div>' },
      ] },
    ],
  },
  {
    id: 'choice', name: 'Checkbox, radio, switch',
    summary: 'Small on/off controls. Yellow means on.',
    use: 'Checkbox: any number of options, or one agreement, inside a form. Radio: exactly one of two to four options. Switch: a setting that takes effect straight away.',
    avoid: 'A switch inside a form that needs a Save button (use a checkbox).',
    spec: [
      ['Checkbox', '20px box, 6px corner, 1.5px --input-border outline; on: --accent fill with a 14px check in --on-accent'],
      ['Radio', '20px circle, same outline; on: 6px --accent ring around a dot in --on-accent'],
      ['Switch', '40 by 24px pill on --surface-sunken with a 16px knob; on: --accent rail, knob in --on-accent moved 16px, in --dur-base'],
      ['Label', '14px --text, 8px to the right; the whole label is clickable'],
      ['Hover', 'Outline turns to --text'],
      ['Focus', '2px --focus-ring outline around the box, 2px away'],
      ['Error', '1.5px --border-danger outline, with a message below the group'],
      ['Disabled', 'Fill --fill-disabled, label --text-disabled'],
      ['Spacing', '12px between options in a column, 24px in a row'],
    ],
    dos: ['Write the label as a positive statement: "Email me updates".', 'Give a group of radios or checkboxes a group label.'],
    donts: ['A single radio on its own.', 'A switch whose effect is not immediate.'],
    a11y: ['Each is a real <input> inside its <label>, so keyboard and screen readers work.', 'A switch is a checkbox with role="switch".', 'Group related options in a <fieldset> with a <legend>.'],
    demos: [
      { title: 'Checkbox', items: [
        { label: 'Rest', html: `<label class="ds-opt"><input type="checkbox">${check}Verified only</label>` },
        { label: 'Hover', html: `<label class="ds-opt is-hover"><input type="checkbox">${check}Verified only</label>` },
        { label: 'Checked', html: `<label class="ds-opt"><input type="checkbox" checked>${check}Verified only</label>` },
        { label: 'Focus', html: `<label class="ds-opt is-focus"><input type="checkbox" checked>${check}Verified only</label>` },
        { label: 'Error', html: `<label class="ds-opt is-error"><input type="checkbox" aria-invalid="true">${check}I accept the terms</label>` },
        { label: 'Disabled', html: `<label class="ds-opt is-disabled"><input type="checkbox" disabled>${check}Verified only</label>` },
        { label: 'Disabled, checked', html: `<label class="ds-opt is-disabled"><input type="checkbox" checked disabled>${check}Verified only</label>` },
      ] },
      { title: 'Radio', items: [
        { label: 'Rest', html: '<label class="ds-opt ds-opt--radio"><input type="radio" name="r-demo"><span class="ds-opt__box"></span>Cards</label>' },
        { label: 'Selected', html: '<label class="ds-opt ds-opt--radio"><input type="radio" name="r-demo" checked><span class="ds-opt__box"></span>Table</label>' },
        { label: 'Hover', html: '<label class="ds-opt ds-opt--radio is-hover"><input type="radio" name="r-demo2"><span class="ds-opt__box"></span>Map</label>' },
        { label: 'Disabled', html: '<label class="ds-opt ds-opt--radio is-disabled"><input type="radio" disabled><span class="ds-opt__box"></span>Map</label>' },
      ] },
      { title: 'Switch', items: [
        { label: 'Off', html: '<label class="ds-opt ds-opt--switch"><input type="checkbox" role="switch"><span class="ds-opt__box"></span>Email me updates</label>' },
        { label: 'On', html: '<label class="ds-opt ds-opt--switch"><input type="checkbox" role="switch" checked><span class="ds-opt__box"></span>Email me updates</label>' },
        { label: 'Focus', html: '<label class="ds-opt ds-opt--switch is-focus"><input type="checkbox" role="switch" checked><span class="ds-opt__box"></span>Email me updates</label>' },
        { label: 'Disabled', html: '<label class="ds-opt ds-opt--switch is-disabled"><input type="checkbox" role="switch" disabled><span class="ds-opt__box"></span>Email me updates</label>' },
      ] },
    ],
  },
  {
    id: 'badge', name: 'Badge and status tag',
    summary: 'A small pill that labels a thing. It is read, not clicked.',
    use: 'Status of a campaign, order or payment; "New", "Verified", "Recommended".',
    avoid: 'Anything clickable (use a chip or button). Long text.',
    spec: [
      ['Size', '24px tall pill, 10px side padding'],
      ['Text', '12px weight 600, one or two words'],
      ['Status', 'Soft fill, 6px dot in the solid status colour, text in the status text colour'],
      ['With icon', 'A 12px icon replaces the dot'],
      ['Solid', '--surface-inverse fill with --text-on-inverse'],
      ['Brand', '--accent fill with --on-accent'],
      ['Words', 'Draft (neutral) · In review (info) · Awaiting approval (warning) · Live, Paid (success) · Rejected, Overdue (danger)'],
    ],
    dos: ['Use the fixed status words.', 'Keep one status per item.'],
    donts: ['Colour with no word.', 'A yellow badge for a status: yellow is brand, not status.'],
    a11y: ['The word carries the meaning, so no extra label is needed.', 'Every status text passes 4.5:1 on its soft fill in both modes.'],
    demos: [
      { title: 'Status', items: [
        { label: 'Neutral', html: '<span class="ds-badge">Draft</span>' },
        { label: 'Info', html: '<span class="ds-badge ds-badge--info">In review</span>' },
        { label: 'Warning', html: '<span class="ds-badge ds-badge--warn">Awaiting approval</span>' },
        { label: 'Success', html: '<span class="ds-badge ds-badge--ok">Live</span>' },
        { label: 'Success', html: '<span class="ds-badge ds-badge--ok">Paid</span>' },
        { label: 'Danger', html: '<span class="ds-badge ds-badge--bad">Rejected</span>' },
        { label: 'Danger', html: '<span class="ds-badge ds-badge--bad">Overdue</span>' },
      ] },
      { title: 'Other kinds', items: [
        { label: 'With icon', html: '<span class="ds-badge ds-badge--ok ds-badge--icon">{{check 12}}Verified</span>' },
        { label: 'Solid', html: '<span class="ds-badge ds-badge--solid">New</span>' },
        { label: 'Brand', html: '<span class="ds-badge ds-badge--brand">Recommended</span>' },
      ] },
    ],
  },
  {
    id: 'chip', name: 'Chip',
    summary: 'A clickable pill: a filter that turns on and off, or a tag that can be removed.',
    use: 'Quick filters, chosen filter values, removable tags.',
    avoid: 'Status (use a badge). Main actions (use a button).',
    spec: [
      ['Size', '32px tall pill, 12px side padding, with a 44px tap area'],
      ['Text', '13px weight 500'],
      ['Rest', '--surface-raised fill, --text label'],
      ['Hover', 'Fill darkens to 10% ink'],
      ['Selected', '--surface-inverse fill with --text-on-inverse'],
      ['Removable', '12px close icon after the label, 6px gap'],
      ['Gap', '8px between chips'],
    ],
    dos: ['Keep labels to one or two words.', 'Show selected chips first when the row scrolls.'],
    donts: ['More than about eight chips in one row.', 'Mixing filter chips and action buttons in one row.'],
    a11y: ['A filter chip is a <button> with aria-pressed.', 'A removable chip has aria-label="Remove …".'],
    demos: [
      { title: 'States', items: [
        { label: 'Rest', html: '<button type="button" class="ds-chip" aria-pressed="false">Beauty</button>' },
        { label: 'Hover', html: '<button type="button" class="ds-chip is-hover" aria-pressed="false">Beauty</button>' },
        { label: 'Selected', html: '<button type="button" class="ds-chip" aria-pressed="true">Beauty</button>' },
        { label: 'Focus', html: '<button type="button" class="ds-chip is-focus" aria-pressed="false">Beauty</button>' },
        { label: 'Removable', html: '<button type="button" class="ds-chip" aria-label="Remove Vietnam">Vietnam{{close 12}}</button>' },
        { label: 'Disabled', html: '<button type="button" class="ds-chip" disabled>Beauty</button>' },
      ] },
    ],
  },
  {
    id: 'card', name: 'Card',
    summary: 'A box that groups one thing. Flat with a hairline; it lifts only when it is a link.',
    use: 'A creator, a campaign, a plan, a feature: anything that is one unit.',
    avoid: 'Wrapping a whole section in a box. Putting cards inside cards.',
    spec: [
      ['Corner', '--r-box, 16px'],
      ['Padding', '--panel-pad: 24 to 32px, or 16px in compact density'],
      ['Inner gap', '8px between title and text; 16px (--stack) between groups'],
      ['Default', '--surface with a 1px --border hairline, no shadow'],
      ['Link card hover', 'Lifts 2px, hairline becomes --border-strong, gains --shadow-card, in --dur-base'],
      ['Selected', '2px --border-emphasis outline and --surface-selected fill'],
      ['Tint', '--surface-raised, no outline'],
      ['Navy block', '--highlight-bg with --text-on-navy. One per page at most'],
      ['Yellow block', '--accent with --on-accent. The closing call to action'],
      ['Title', '18px weight 600 (.ds-card-title); text 14px (.ds-small)'],
    ],
    dos: ['Make the whole card one link when it leads somewhere.', 'Keep one main action per card.'],
    donts: ['Shadows on cards at rest.', 'More than one navy or yellow block on a page.', 'Different corner sizes on the same page.'],
    a11y: ['A link card is one <a> around the content, with a clear heading inside.', 'Selected cards in a choice set use aria-pressed or a radio group.'],
    demos: [
      { title: 'Kinds', layout: 'grid', items: [
        { label: 'Default', html: '<article class="ds-card"><h3 class="ds-card-title">Find creators yourself</h3><p class="ds-small">Search. Compare. Book.</p></article>' },
        { label: 'Link card, hover', html: '<a class="ds-card ds-card--link is-hover" href="#card"><h3 class="ds-card-title">Let our team run it</h3><p class="ds-small">One manager. Every market.</p></a>' },
        { label: 'Selected', html: '<article class="ds-card is-selected"><h3 class="ds-card-title">Standard plan</h3><p class="ds-small">Sample plan text.</p></article>' },
        { label: 'Tint', html: '<article class="ds-card ds-card--tint"><h3 class="ds-card-title">Tinted</h3><p class="ds-small">Quiet supporting content.</p></article>' },
        { label: 'Navy block', html: '<article class="ds-card ds-card--navy"><h3 class="ds-card-title">Navy block</h3><p class="ds-small">One per page at most.</p></article>' },
        { label: 'Yellow block', html: '<article class="ds-card ds-card--accent"><h3 class="ds-card-title">Start with one market</h3><p class="ds-small">The closing call to action.</p></article>' },
      ] },
    ],
  },
  {
    id: 'tabs', name: 'Tabs and segmented control',
    summary: 'Tabs switch between parts of one page. A segmented control switches how the same content is shown.',
    use: 'Tabs: Overview, Creators, Content, Reports. Segmented control: Table or Cards, Monthly or Yearly.',
    avoid: 'Navigation between different pages (use links). More than about six tabs.',
    spec: [
      ['Tabs', '14px weight 600 labels, 24px apart, on a 1px --border line; height --ctl-h'],
      ['Active tab', '--text label with a 2px --accent line under it'],
      ['Tab hover', 'Label turns to --text'],
      ['Tab disabled', '--text-disabled'],
      ['Segmented rail', 'Pill on --surface-raised with 4px padding'],
      ['Segment', '28px tall, 14px side padding, 13px weight 600, with a 44px tap area'],
      ['Active segment', '--surface fill with a hairline, --text label'],
      ['Overflow', 'Tabs scroll sideways on small screens; they never wrap'],
    ],
    dos: ['Short, parallel labels.', 'Keep the same tab selected when the page reloads.'],
    donts: ['Tabs inside tabs.', 'A segmented control with more than three segments.'],
    a11y: ['Tabs: role="tablist", role="tab" with aria-selected, and arrow keys to move.', 'Segmented control: buttons with aria-pressed inside a role="group" with a label.'],
    demos: [
      { title: 'Tabs', layout: 'col', items: [
        { label: 'Active, hover, rest, disabled', html: '<div class="ds-tabs" role="tablist" aria-label="Campaign"><button type="button" role="tab" aria-selected="true">Overview</button><button type="button" role="tab" aria-selected="false" class="is-hover">Creators</button><button type="button" role="tab" aria-selected="false">Content</button><button type="button" role="tab" aria-selected="false" disabled>Reports</button></div>' },
      ] },
      { title: 'Segmented control', items: [
        { label: 'Two segments', html: '<div class="ds-seg" role="group" aria-label="View"><button type="button" aria-pressed="true">Table</button><button type="button" aria-pressed="false">Cards</button></div>' },
        { label: 'Three segments', html: '<div class="ds-seg" role="group" aria-label="Period"><button type="button" aria-pressed="false">Week</button><button type="button" aria-pressed="true">Month</button><button type="button" aria-pressed="false">Year</button></div>' },
      ] },
    ],
  },
  {
    id: 'table', name: 'Table',
    summary: 'Rows of the same kind of thing, compared across columns.',
    use: 'Lists people scan and compare: creators, campaigns, orders, payments.',
    avoid: 'One or two items (use cards). Layout (never use a table to position things).',
    spec: [
      ['Frame', '16px corner with a 1px hairline (.ds-tablewrap); scrolls sideways on small screens'],
      ['Header', '40px tall; 11px uppercase labels, weight 600, 0.1em letter spacing, on --surface-raised'],
      ['Row', '--row-h: 56px, or 40px in compact density; 1px --border line between rows'],
      ['Cell', '14px --text-muted; --cell-pad side padding (16px, or 12px compact)'],
      ['Main cell', 'Weight 600 in --text (wrap it in <b>)'],
      ['Numbers', 'Right-aligned, tabular figures (.is-num)'],
      ['Hover row', '--surface-hover'],
      ['Selected row', '--surface-selected'],
      ['Status', 'A badge, never plain coloured text'],
    ],
    dos: ['Left-align text, right-align numbers.', 'Put the thing\'s name in the first column.', 'Use compact density when there are many rows.'],
    donts: ['Vertical lines between columns.', 'Zebra stripes.', 'Centred text.'],
    a11y: ['Use real <table>, <thead>, <th scope="col"> and a <caption> (visually hidden is fine).', 'Sortable headers are buttons with aria-sort on the <th>.'],
    demos: [
      { title: 'Rest, hover and selected rows', layout: 'col', items: [
        { label: 'Comfortable', html: '<div class="ds-tablewrap"><table class="ds-table"><caption class="ds-sr">Sample campaigns</caption><thead><tr><th scope="col">Campaign</th><th scope="col">Market</th><th scope="col">Status</th><th scope="col" class="is-num">Views</th></tr></thead><tbody><tr><td><b>Sample launch</b></td><td>Vietnam</td><td><span class="ds-badge ds-badge--ok">Live</span></td><td class="is-num">120K</td></tr><tr class="is-hover"><td><b>Sample promo</b></td><td>Japan</td><td><span class="ds-badge ds-badge--warn">Awaiting approval</span></td><td class="is-num">84K</td></tr><tr class="is-selected"><td><b>Sample season</b></td><td>Korea</td><td><span class="ds-badge">Draft</span></td><td class="is-num">0</td></tr></tbody></table></div>' },
        { label: 'Compact · data-density="compact"', html: '<div class="ds-tablewrap" data-density="compact"><table class="ds-table"><caption class="ds-sr">Sample campaigns, compact</caption><thead><tr><th scope="col">Campaign</th><th scope="col">Market</th><th scope="col">Status</th><th scope="col" class="is-num">Views</th></tr></thead><tbody><tr><td><b>Sample launch</b></td><td>Vietnam</td><td><span class="ds-badge ds-badge--ok">Live</span></td><td class="is-num">120K</td></tr><tr><td><b>Sample promo</b></td><td>Japan</td><td><span class="ds-badge ds-badge--info">In review</span></td><td class="is-num">84K</td></tr></tbody></table></div>' },
      ] },
    ],
  },
  {
    id: 'feedback', name: 'Tooltip and toast',
    summary: 'Two short messages on the inverse surface. A tooltip explains; a toast confirms.',
    use: 'Tooltip: what an icon or a number means. Toast: "Campaign saved", with an optional Undo.',
    avoid: 'Errors the person must act on (use an alert or a field error). Anything essential in a tooltip.',
    spec: [
      ['Tooltip', '12px text, 6px corner, 6px by 10px padding, 240px wide at most, --surface-inverse'],
      ['Tooltip timing', 'Appears after 300ms on hover or at once on focus; --z-tooltip (200)'],
      ['Toast', '14px text, 10px corner, 48px tall at least, 400px wide at most, --shadow-toast'],
      ['Toast action', 'One underlined text action, weight 600, on the right'],
      ['Toast place and timing', 'Bottom centre, 24px from the edge; leaves after 5 seconds; --z-toast (100); enters in --dur-slow'],
    ],
    dos: ['One sentence, no full stop needed.', 'Offer Undo for anything destructive.'],
    donts: ['Buttons or links inside a tooltip.', 'More than one toast at a time.', 'A toast for an error.'],
    a11y: ['Tooltip: role="tooltip", tied with aria-describedby; it also opens on keyboard focus.', 'Toast: role="status" so it is read out without stealing focus.'],
    demos: [
      { title: 'Tooltip and toast', items: [
        { label: 'Tooltip', html: '<span class="ds-tip" role="tooltip">Average of the last 12 posts</span>' },
        { label: 'Toast', html: '<div class="ds-toast" role="status">{{check 18}}Campaign saved<button type="button">Undo</button></div>' },
      ] },
    ],
  },
  {
    id: 'modal', name: 'Modal',
    summary: 'A panel over the page for one short task or one decision.',
    use: 'Confirming something that cannot be undone; a short form that should not lose the page behind it.',
    avoid: 'Long forms or anything with steps (use a page). Information that needs no decision.',
    spec: [
      ['Panel', '--surface, 16px corner, --shadow-modal'],
      ['Width', '480px; 640px for forms (.ds-modal--wide); full width minus 16px on phones'],
      ['Header', '20px title (.ds-card-title-lg) and a small text-look close button; padding 20px 24px 0'],
      ['Body', '14px --text-muted; padding 12px 24px 24px'],
      ['Footer', 'Hairline on top; padding 16px 24px; buttons on the right, 8px apart, main action last'],
      ['Scrim', '--scrim over the page; --z-overlay (80); the modal is --z-modal (90)'],
      ['Motion', 'Fades and rises 8px in --dur-slow with --ease-enter; leaves with --ease-exit'],
    ],
    dos: ['Ask one question in the title: "Delete this draft?".', 'Name the action on the button: "Delete draft", "Keep draft".'],
    donts: ['"Are you sure?" with "Yes" and "No".', 'A modal that opens another modal.', 'Scrolling body text.'],
    a11y: ['role="dialog" with aria-modal="true" and aria-labelledby pointing at the title.', 'Focus moves into the modal, stays inside, and returns to the opener on close.', 'Escape and the close button both close it.'],
    demos: [
      { title: 'Confirmation', layout: 'col', items: [
        { label: 'On the scrim', html: '<div class="ds-scrim" style="border-radius:var(--r-box)"><div class="ds-modal" role="dialog" aria-modal="true" aria-labelledby="m-title"><div class="ds-modal__head"><h2 class="ds-card-title-lg" id="m-title">Delete this draft?</h2><button type="button" class="ds-btn ds-btn--text ds-btn--icon ds-btn--sm" aria-label="Close">{{close 16}}</button></div><div class="ds-modal__body">The draft and its notes are removed. This cannot be undone.</div><div class="ds-modal__foot"><button type="button" class="ds-btn ds-btn--outline ds-btn--sm">Keep draft</button><button type="button" class="ds-btn ds-btn--danger ds-btn--sm">Delete draft</button></div></div></div>' },
      ] },
    ],
  },
  {
    id: 'avatar', name: 'Avatar and empty state',
    summary: 'An avatar stands for a person or brand. An empty state fills a list that has nothing yet.',
    use: 'Avatar: creators, managers, brands. Empty state: an empty table, list, inbox or search result.',
    avoid: 'An empty state for an error (use an alert).',
    spec: [
      ['Avatar sizes', '28px (small) · 40px (default) · 56px (large); always a circle'],
      ['Avatar content', 'A photo that fills the circle, or two initials at weight 600 on --accent-soft'],
      ['Avatar group', 'Overlap of 8px with a 2px ring in the page colour; "+4" for the rest'],
      ['Empty state', 'Tinted block (--surface-raised), 16px corner, 40px by 24px padding, everything centred'],
      ['Empty state content', '32px icon in --text-subtle · 18px title · one 14px line, 44 characters wide at most · one small primary button'],
    ],
    dos: ['Say what will appear here and how to add the first one.', 'Use initials when there is no photo.'],
    donts: ['"No data".', 'An illustration larger than the message.'],
    a11y: ['A photo avatar has alt text with the name; a decorative one has alt="".', 'The empty state title is a heading at the right level for its place on the page.'],
    demos: [
      { title: 'Avatar', items: [
        { label: 'Small · 28px', html: '<span class="ds-avatar ds-avatar--sm">AK</span>' },
        { label: 'Default · 40px', html: '<span class="ds-avatar">AK</span>' },
        { label: 'Large · 56px', html: '<span class="ds-avatar ds-avatar--lg">AK</span>' },
        { label: 'Group', html: '<span class="ds-avatars"><span class="ds-avatar">AK</span><span class="ds-avatar">MT</span><span class="ds-avatar">+4</span></span>' },
      ] },
      { title: 'Empty state', layout: 'col', items: [
        { label: 'Empty list', html: '<div class="ds-empty">{{inbox 32}}<h3 class="ds-card-title">No campaigns yet</h3><p class="ds-small">Create your first campaign to see it here.</p><button type="button" class="ds-btn ds-btn--sm">Create campaign</button></div>' },
      ] },
    ],
  },
  {
    id: 'link', name: 'Link',
    summary: 'Goes to another page or place. Text colour with an underline.',
    use: 'Links inside text; "See all case studies" under a section.',
    avoid: 'Actions that change something (use a button).',
    spec: [
      ['Colour', '--text-link: the same as the text. The underline marks it as a link'],
      ['Underline', '1px, 3px below the text; 2px on hover'],
      ['Weight', '500 inside text; 600 for the standalone arrow link'],
      ['Arrow link', '16px arrow after the label, 6px gap; the arrow moves 3px on hover in --dur-base'],
      ['Focus', '2px --focus-ring outline, 2px away'],
    ],
    dos: ['Say where the link goes: "See all case studies".', 'Use the arrow link for the one way onward at the end of a section.'],
    donts: ['"Click here" or "Read more".', 'Yellow link text on a light background.', 'An underline on anything that is not a link.'],
    a11y: ['Use a real <a href>.', 'A link that opens a new tab says so in its text or label.'],
    demos: [
      { title: 'Kinds and states', items: [
        { label: 'In text', html: '<p class="ds-body">Rates are shown up front. <a class="ds-link" href="#link">See how pricing works</a>.</p>' },
        { label: 'Hover', html: '<a class="ds-link is-hover" href="#link">See how pricing works</a>' },
        { label: 'Focus', html: '<a class="ds-link is-focus" href="#link">See how pricing works</a>' },
        { label: 'Arrow link', html: '<a class="ds-link ds-link--arrow" href="#link">See all case studies{{arrow 16}}</a>' },
      ] },
    ],
  },
  {
    id: 'divider', name: 'Divider',
    summary: 'A hairline that separates two groups.',
    use: 'Between groups inside a card or panel; between list rows; "or" between two ways to sign in.',
    avoid: 'Between sections of a page: space separates sections, not lines.',
    spec: [
      ['Line', '1px --border, full width'],
      ['Space around', '16px above and below inside a card; 24px in a panel'],
      ['With a word', '12px --text-subtle word in the middle with 12px gaps'],
    ],
    dos: ['Prefer space. Add a line only when space is not enough.'],
    donts: ['Thick or coloured lines.', 'Lines around every block.'],
    a11y: ['Use <hr> so it is announced as a separator; a purely decorative one takes aria-hidden="true".'],
    demos: [
      { title: 'Divider', layout: 'col', items: [
        { label: 'Plain', html: '<hr class="ds-divider">' },
        { label: 'With a word', html: '<div class="ds-divider ds-divider--label" role="separator">or</div>' },
      ] },
    ],
  },
  {
    id: 'sechead', name: 'Section heading',
    summary: 'The start of every section: a small label, the title, and an optional note or link.',
    use: 'At the top of each section on any page.',
    avoid: 'Inside cards (use the card title).',
    spec: [
      ['Order', 'Small label (.ds-label) · title (.ds-section, or .ds-head on work pages) · optional note (.ds-lede)'],
      ['Gaps', '12px between the parts; --hdr-gap (32 to 64px) below the block'],
      ['Label', '11px uppercase, weight 600, 0.14em letter spacing, --text-subtle'],
      ['Title', 'One or two short lines, sentence case, one weight throughout'],
      ['Note', 'One sentence at most, or a single arrow link'],
      ['Alignment', 'Left by default; centred (.ds-sechead--center) only for a closing section'],
      ['Row form', 'Title on the left, a link or control on the right, aligned to the bottom (.ds-sechead--row)'],
    ],
    dos: ['One idea per title.', 'Use the same form for every section on a page.'],
    donts: ['Italics, underlines or a second colour inside the title.', 'A paragraph under the title.'],
    a11y: ['The title is a real heading (<h2> for a section), in order, with no skipped levels.', 'The small label is a <p>, not a heading.'],
    demos: [
      { title: 'Forms', layout: 'col', items: [
        { label: 'Default', html: '<header class="ds-sechead" style="margin-bottom:0"><p class="ds-label">Markets</p><h2 class="ds-section">Every market differs. We’re in each one.</h2><p class="ds-lede">One contact. Many countries.</p></header>' },
        { label: 'Row form with a link', html: '<header class="ds-sechead ds-sechead--row" style="margin-bottom:0"><p class="ds-label">Tools</p><h2 class="ds-section">Our managers’ tools, open to you.</h2><a class="ds-link ds-link--arrow ds-sechead__side" href="#sechead">See all tools{{arrow 16}}</a></header>' },
        { label: 'Work page', html: '<header class="ds-sechead" style="margin-bottom:0"><p class="ds-label">Campaigns</p><h2 class="ds-head">All campaigns</h2></header>' },
      ] },
    ],
  },
  {
    id: 'media', name: 'Media tile',
    summary: 'A photo or video in one of four fixed shapes, with the box corner.',
    use: 'Creator photos, post and reel thumbnails, case study covers.',
    avoid: 'Free-form sizes. Text laid directly over a photo without a tag.',
    spec: [
      ['Shapes', 'Portrait 4:5 (default) · square 1:1 · story 9:16 · wide 16:9'],
      ['Corner', '--r-box, 16px'],
      ['Image', 'Fills the tile (object-fit: cover); the tile colour shows while it loads'],
      ['Tag', 'Bottom left, 8px in: 24px pill on --surface, 11px weight 600, one line'],
      ['Action', 'Top right, 8px in: a small icon button, such as Save'],
      ['Link tile hover', 'The image grows 4% in --dur-slow; the tile itself does not move'],
    ],
    dos: ['Use the same shape for every tile in one row.', 'Keep faces and products inside the middle of the frame.'],
    donts: ['Stretched or squashed images.', 'More than one tag and one action on a tile.', 'Photos that show real brands that are not clients.'],
    a11y: ['Meaningful images have alt text; decorative ones have alt="".', 'Video never plays sound on its own and has a pause control if it moves.'],
    demos: [
      { title: 'Shapes', layout: 'grid', items: [
        { label: 'Portrait 4:5', html: '<figure class="ds-media" style="margin:0"><span class="ds-media__tag">Beauty · Vietnam</span></figure>' },
        { label: 'Square 1:1', html: '<figure class="ds-media ds-media--square" style="margin:0"><span class="ds-media__tag">Tech · Japan</span><span class="ds-media__action"><button type="button" class="ds-btn ds-btn--white ds-btn--icon ds-btn--sm" aria-label="Save">{{bookmark 16}}</button></span></figure>' },
        { label: 'Wide 16:9', html: '<figure class="ds-media ds-media--wide" style="margin:0"><span class="ds-media__tag">{{play 12}}Case study</span></figure>' },
        { label: 'Story 9:16', html: '<figure class="ds-media ds-media--story" style="margin:0;max-width:160px"><span class="ds-media__tag">Reel</span></figure>' },
      ] },
    ],
  },
  {
    id: 'alert', name: 'Alert',
    summary: 'A message in the page that the person should read before going on.',
    use: 'Something went wrong; something needs attention; an important note about this page.',
    avoid: 'Confirming a small success (use a toast). Field-level errors (use the field error).',
    spec: [
      ['Shape', '10px corner, 12px by 16px padding, full width of its container'],
      ['Parts', '16px icon · message (optional bold title on its own line) · optional link or close button on the right'],
      ['Text', '14px, line height 1.5'],
      ['Kinds', 'Neutral · info · success · warning · danger: soft fill, status text colour, icon in the solid status colour'],
      ['Place', 'Above the content it is about, never floating'],
    ],
    dos: ['Say what happened and what to do next.', 'Put the fix in a link inside the alert.'],
    donts: ['More than one alert stacked.', 'An alert that never goes away for something already fixed.'],
    a11y: ['Errors use role="alert"; everything else uses role="status".', 'The icon is decorative; the words carry the meaning.'],
    demos: [
      { title: 'Kinds', layout: 'col', items: [
        { label: 'Info', html: '<div class="ds-alert ds-alert--info" role="status">{{clock 16}}<div><b>Review takes one working day</b>We will email you when it is done.</div></div>' },
        { label: 'Success', html: '<div class="ds-alert ds-alert--ok" role="status">{{check 16}}<div>Payment received. Your campaign is live.</div></div>' },
        { label: 'Warning', html: '<div class="ds-alert ds-alert--warn" role="status">{{bell 16}}<div>Two creators have not replied. <a class="ds-link" href="#alert">Send a reminder</a></div></div>' },
        { label: 'Danger', html: '<div class="ds-alert ds-alert--bad" role="alert">{{close 16}}<div><b>The file did not upload</b>It is larger than 200 MB. Choose a smaller file.</div></div>' },
        { label: 'Neutral', html: '<div class="ds-alert" role="status">{{shield 16}}<div>Sample data. Nothing on this page is real.</div></div>' },
      ] },
    ],
  },
  {
    id: 'loading', name: 'Loading',
    summary: 'Three ways to show waiting: a skeleton for content, a spinner for an action, a bar for known progress.',
    use: 'Skeleton: a page or list is loading. Spinner: a short wait with no layout to show. Progress bar: an upload or a multi-step task.',
    avoid: 'A spinner over a whole page. Any of them for waits under 300ms.',
    spec: [
      ['Skeleton line', '14px tall, 6px corner, --surface-raised with a slow shimmer (1.4s)'],
      ['Skeleton title', '24px tall, 60% wide'],
      ['Skeleton box', 'The media tile shape, 16px corner'],
      ['Skeleton circle', '40px, for an avatar'],
      ['Spinner', '20px ring, 2px stroke, one turn in 0.7s; inside a button it is 16px'],
      ['Progress bar', '6px tall, 3px corner, --surface-sunken track with an --accent fill; width changes in --dur-slow'],
    ],
    dos: ['Match the skeleton to the layout that will appear.', 'Show a number next to a progress bar when you know it.'],
    donts: ['A skeleton that looks nothing like the content.', 'Endless spinners: after 10 seconds say what is happening.'],
    a11y: ['The loading region has aria-busy="true".', 'A progress bar uses role="progressbar" with aria-valuenow.', 'Shimmer and spin slow down or stop for reduced motion.'],
    demos: [
      { title: 'Skeleton', layout: 'grid', items: [
        { label: 'A card loading', html: '<div class="ds-card" aria-busy="true"><span class="ds-skel ds-skel--title"></span><span class="ds-skel"></span><span class="ds-skel" style="width:80%"></span></div>' },
        { label: 'A row loading', html: '<div style="display:flex;gap:12px;align-items:center" aria-busy="true"><span class="ds-skel ds-skel--circle"></span><span style="flex:1;display:grid;gap:8px"><span class="ds-skel" style="width:50%"></span><span class="ds-skel" style="width:30%"></span></span></div>' },
      ] },
      { title: 'Spinner and progress', items: [
        { label: 'Spinner', html: '<span class="ds-spinner" role="status" aria-label="Loading"></span>' },
        { label: 'Progress · 60%', html: '<span class="ds-progress" role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100" aria-label="Upload" style="width:220px"><i style="width:60%"></i></span>' },
      ] },
    ],
  },
  {
    id: 'accordion', name: 'Accordion',
    summary: 'A list of questions or headings that open one at a time to show their text.',
    use: 'FAQ; secondary detail people may skip.',
    avoid: 'Content everyone needs to read. Navigation.',
    spec: [
      ['Row', '56px tall at least; 1px --border line above each row and below the last'],
      ['Heading', '18px weight 600, --text; a plus on the right that becomes a minus when open'],
      ['Sign', '12px, 2px strokes, in the text colour (not yellow)'],
      ['Body', '16px --text-muted, 72 characters wide at most, 20px below'],
      ['Behaviour', 'Click or Enter toggles a row; rows open independently'],
    ],
    dos: ['Write each heading as the question people actually ask.', 'Keep answers to a few sentences.'],
    donts: ['Accordions inside accordions.', 'Hiding the main message of a page in one.'],
    a11y: ['Built on <details> and <summary>, so it works with a keyboard and screen readers without script.'],
    demos: [
      { title: 'Closed and open', layout: 'col', items: [
        { label: 'Two rows', html: '<div><details class="ds-acc" open><summary>How are rates set?</summary><div class="ds-acc__body">Each creator sets a rate per format. You see it before you book.</div></details><details class="ds-acc"><summary>Which markets do you cover?</summary><div class="ds-acc__body">Sample answer text.</div></details></div>' },
      ] },
    ],
  },
  {
    id: 'crumbs', name: 'Breadcrumbs',
    summary: 'Shows where a page sits and gives a way back up.',
    use: 'Any page two or more levels deep.',
    avoid: 'Top-level pages. Steps of a flow (use a step indicator).',
    spec: [
      ['Text', '13px --text-subtle; the current page is --text at weight 500'],
      ['Separator', 'A slash in --border-strong with 6px on each side'],
      ['Hover', 'The link turns to --text with an underline'],
      ['Place', 'Above the page title'],
      ['Wrapping', 'Wraps to a second line on small screens; it is never cut off'],
    ],
    dos: ['Start at the top level and end at the current page.', 'Use the pages\' real names.'],
    donts: ['Making the current page a link.', 'More than four levels.'],
    a11y: ['A <nav aria-label="Breadcrumb"> around an ordered list.', 'The current page has aria-current="page".'],
    demos: [
      { title: 'Breadcrumbs', layout: 'col', items: [
        { label: 'Three levels', html: '<nav aria-label="Breadcrumb"><ol class="ds-crumbs"><li><a href="#crumbs">Creators</a></li><li><a href="#crumbs" class="is-hover">Vietnam</a></li><li><span aria-current="page">Beauty</span></li></ol></nav>' },
      ] },
    ],
  },
  {
    id: 'pages', name: 'Pagination',
    summary: 'Moves through a long list one page at a time.',
    use: 'Tables and lists with more rows than one page shows.',
    avoid: 'Short lists. Feeds that load more as you scroll.',
    spec: [
      ['Item', '36px circle-ended pill, 14px weight 600, tabular figures, 4px apart, with a 44px tap area'],
      ['Current page', '--surface-inverse fill with --text-on-inverse'],
      ['Hover', '--surface-hover fill, --text label'],
      ['Gap', 'An ellipsis for skipped pages; always show the first and last page'],
      ['Previous and next', 'Text buttons at the ends; disabled at the first and last page'],
      ['Place', 'Under the list, left-aligned, with the count ("1–20 of 240") on the right'],
    ],
    dos: ['Show the total count.', 'Keep the person\'s place when they go back.'],
    donts: ['More than seven numbers at once.', 'Pagination and "load more" together.'],
    a11y: ['A <nav aria-label="Pagination"> around a list.', 'The current page has aria-current="page"; each number has a label like "Page 3".'],
    demos: [
      { title: 'Pagination', layout: 'col', items: [
        { label: 'Current, hover, gap, disabled', html: '<nav aria-label="Pagination"><ul class="ds-pages"><li><button type="button" disabled>Previous</button></li><li><a href="#pages" aria-current="page" aria-label="Page 1">1</a></li><li><a href="#pages" class="is-hover" aria-label="Page 2">2</a></li><li><a href="#pages" aria-label="Page 3">3</a></li><li><span>…</span></li><li><a href="#pages" aria-label="Page 12">12</a></li><li><button type="button">Next</button></li></ul></nav>' },
      ] },
    ],
  },
]

const CONTAINER = /^(div|ul|ol|table|thead|tbody|tr|nav|header|details|figure|article)$/
const LINE = /^(li|label|p|h1|h2|h3|summary|button|a|td|th|caption|textarea|input|hr|span)$/
/** Lay example HTML out over indented lines so it can be read and copied. */
export function pretty(html) {
  const lines = ['']
  let depth = 0
  const open = () => lines.push('  '.repeat(depth))
  for (const part of html.split(/(<[^>]+>)/).filter(Boolean)) {
    const tag = /^<(\/?)([a-z0-9]+)/.exec(part)
    if (!tag) { lines[lines.length - 1] += part; continue }
    const [, closing, name] = tag
    if (CONTAINER.test(name)) {
      if (closing) depth = Math.max(0, depth - 1)
      open(); lines[lines.length - 1] += part
      if (!closing) depth++
      open()
    } else {
      if (!closing && LINE.test(name) && lines[lines.length - 1].trim()) open()
      lines[lines.length - 1] += part
    }
  }
  return lines.filter((l) => l.trim()).join('\n')
}
