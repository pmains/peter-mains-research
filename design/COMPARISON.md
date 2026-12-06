# Inkling 2 Mini vs. the edited site

## Experiment

The supervising agent kept its normal model (DeepSeek Flash). The design
requests went to the configured civic lane only:

- provider: `phone-civic`
- model: `phone-civic/inkling2-mini-civic`
- backend: local OpenAI-compatible chat-completions endpoint
- context: 4,096 tokens
- thinking: off
- runs: sequential, fresh history

## Run 1 — visual direction

The first gateway attempt returned a 120,000 ms timeout after 121.38 s. The
request had been sent; no output was retained. The direct local backend was
used next with a 360-token cap.

- prompt: 225 tokens
- completion: 360 tokens
- finish: `length`
- wall time: 230.30 s
- output: 195 words

The response covered palette, typography, homepage composition, and began the
mobile reading order. It did not reach the navigation model. The direction was:

- warm off-white `#FAF8F4`, near-black `#1C1B19`, deep teal `#0E5E5A`,
  muted gray `#6E6A63`
- serif display, humanist sans body, mono for labels
- 1.6–1.75 line height, 62–68 character measure
- no hero image, no gradients, no shadows, no decorative color blocks
- small wordmark + identity statement, short intro, three large sections,
  secondary small-business cards, blog teaser
- no stats or badges

## Run 2 — full header/hero fragment, capped

A 700-token cap was not enough. The model spent the entire budget on the
document head and CSS, reaching 68 lines and stopping mid-value at
`.subtitle { font-family: "Courier New", mono`. There was no body markup. The
partial output is preserved as evidence, not rendered as the site.

## Run 3 — smaller recovery slice

A 450-token cap and a shorter brief asked for one compact HTML body fragment
with a small style block.

- prompt: 292 tokens
- completion: 450 tokens
- finish: `length`
- wall time: 203.63 s
- output: header, hero, and two and a half cards; no style block; stopped at
  `<p>Voice-first email</p><`

Both runs capped. The rendered original is therefore a reconstruction:

- CSS: run 2's output, with only the truncated `.subtitle` value closed.
- Body: run 3's output, with the third card completed and the card list closed.
- Completion rules: a clearly labelled block for classes run 2 did not reach.
- The reconstruction is labelled in the HTML. The exact raw outputs remain in
  `raw/`.

The original preview is `design/inkling/rendered/inkling-original.html`.
The repaired variant is `design/inkling/rendered/inkling-edited.html`.

## Evaluation

### Hierarchy

Inkling's direction is flatter and quieter than the edited site. It puts the
wordmark and identity statement first, then a short intro, then three large
sections. The original reconstruction renders the three paths as bare text
columns; the repaired variant adds card borders and spacing, which makes the
three choices read as choices rather than a paragraph list. The edited site
keeps the editorial order but adds a stronger display scale, a current-work
aside, a writing list, publisher cards, and a secondary web-work section. The
result is more informative but less sparse.

### Mobile layout

The original header uses a flex-wrap layout. At 390 px, the five nav links wrap
and put "About" on its own line below the others. The repaired variant tightens
the nav type and gap so all five links fit on one row at 390 px, while keeping
44 px targets. Both versions stack the three cards; the repaired variant keeps
the card borders visible. Neither overflows at 390 px. The main site goes
further: it adds a visible table-scroll cue for data tables and a tested
skip-link target.

### Accessibility

Inkling included a skip link and a visible `:focus-visible` ring in the
partial CSS, which is a good instinct. Both the original reconstruction and the
repaired variant returned zero axe WCAG 2.2 AA violations at 1440 px and
390 px. The manual difference is structural: the original makes the hero the
skip target and has no `<main>` landmark, while the repaired variant wraps the
hero in `<main id="main">`. The repaired variant also points the nav and cards
at real routes instead of `#`, adds a meta description, and keeps 44 px
targets. The main site adds `aria-current`, a focusable main landmark, and a
full page-level audit.

### Brand fit

The teal accent reads as civic-technology or institutional. It is credible, but
it is cooler and more generic than the warm cream, ink, and rust system used in
the edited site. The repaired Inkling variant stays with teal; it is a repair of
its own direction, not a restyle into the main site. Inkling's use of Georgia
and Segoe UI is serviceable; the main site's Iowan/Palatino display and system
sans give the page more character without external fonts.

### Edits needed

The unedited Inkling slice needed:

- completion of the truncated CSS and body markup
- a completed third card and closed list
- a responsive card grid with visible card boundaries
- a focusable main landmark and a tested skip-link target
- a mobile nav that fits at 390 px without a second row
- real link targets instead of `#`
- a meta description
- heading order and landmark review
- contrast checks and overflow checks

The repaired variant addresses those items. It does not attempt to add the
writing, model-study, or web-work sections; those belong to the main site, not
to the Inkling fragment experiment.

## What shipped from Inkling vs. what I built

Inkling supplied the visual direction: warm paper, near-black ink, one restrained
accent, serif display, sans body, mono labels, no hero image, three large paths,
and a quiet editorial order. The edited site keeps those decisions but changes
the accent to rust, tightens the type scale, adds the current-work aside, the
writing and model-study structure, the publisher cards, the web-work section,
the dark footer, and the accessibility and responsive repairs. The site build,
content, and verification are the supervising agent's work.
