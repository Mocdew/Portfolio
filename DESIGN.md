---
name: Olumide Erinfolami
description: A plain white page, signed by hand, where the proof is set in bold numbers inside plain sentences.
colors:
  paper: '#ffffff'
  panel: '#f0f3f6'
  hairline: '#e3e7eb'
  ink: '#121212'
  muted: '#55595e'
  dim: '#686c72'
  slate: '#0e1a24'
  night-paper: '#121212'
  night-panel: '#0e1a24'
  night-hairline: '#24303a'
  night-ink: '#eeeeee'
  night-muted: '#a6abb0'
  night-dim: '#8e949a'
  night-slate: '#a9bccd'
  night-slate-signal: '#5f7d96'
typography:
  signature:
    fontFamily: "Hurricane, 'Snell Roundhand', cursive"
    fontSize: 'clamp(2.6rem, 11.5vw, 6.25rem)'
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: '0.005em'
  display:
    fontFamily: "'Geist Variable', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: '2.75rem'
    fontWeight: 700
    lineHeight: 1.05
    letterSpacing: '-0.04em'
  headline:
    fontFamily: "'Geist Variable', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: '1.65rem'
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: '-0.02em'
  proof-number:
    fontFamily: "'Geist Variable', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: '1.55em'
    fontWeight: 700
    lineHeight: 1
    letterSpacing: '-0.045em'
    fontFeature: "'tnum'"
  title:
    fontFamily: "'Geist Variable', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: '1.125rem'
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: '-0.02em'
  body:
    fontFamily: "'Geist Variable', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: '1.0625rem'
    fontWeight: 400
    lineHeight: 1.625
    fontFeature: "'ss01', 'cv11'"
  label:
    fontFamily: "'Geist Variable', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
    fontSize: '0.875rem'
    fontWeight: 500
    lineHeight: 1.4
  data:
    fontFamily: "'Geist Mono Variable', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: '0.75rem'
    fontWeight: 400
    lineHeight: 1.4
    fontFeature: "'tnum'"
rounded:
  focus: '6px'
  figure: '12px'
  card: '16px'
  pill: '9999px'
spacing:
  chip-gap: '0.5rem'
  control-gap: '0.75rem'
  row: '1.5rem'
  block: '2.5rem'
  section: '4rem'
  gutter-mobile: '1.25rem'
  gutter: '2rem'
  column: '48rem'
components:
  button-primary:
    backgroundColor: '{colors.ink}'
    textColor: '{colors.paper}'
    typography: '{typography.label}'
    rounded: '{rounded.pill}'
    padding: '0 20px'
    height: '44px'
  button-secondary:
    backgroundColor: 'transparent'
    textColor: '{colors.ink}'
    typography: '{typography.label}'
    rounded: '{rounded.pill}'
    padding: '0 20px'
    height: '44px'
  button-secondary-hover:
    backgroundColor: '{colors.panel}'
  filter-chip:
    backgroundColor: 'transparent'
    textColor: '{colors.muted}'
    typography: '{typography.label}'
    rounded: '{rounded.pill}'
    padding: '0 14px'
    height: '36px'
  filter-chip-active:
    backgroundColor: '{colors.slate}'
    textColor: '{colors.paper}'
  metric-chip:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.ink}'
    rounded: '{rounded.pill}'
    padding: '4px 10px'
  tag-chip:
    backgroundColor: '{colors.panel}'
    textColor: '{colors.muted}'
    rounded: '{rounded.pill}'
    padding: '4px 10px'
  nav-pill:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.ink}'
    rounded: '{rounded.pill}'
    height: '56px'
  nav-link:
    textColor: '{colors.muted}'
    typography: '{typography.label}'
    rounded: '{rounded.pill}'
    padding: '0 12px'
    height: '36px'
  nav-link-hover:
    backgroundColor: '{colors.panel}'
    textColor: '{colors.ink}'
  featured-card:
    backgroundColor: '{colors.paper}'
    rounded: '{rounded.card}'
    padding: '28px'
  command-palette:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.ink}'
    rounded: '{rounded.card}'
    width: '32rem'
---

# Design System: Olumide Erinfolami

## Overview

**Creative North Star: "The Signed Ledger"**

A plain white page that a person signed by hand. The name is written once in a bold brush script and underlined in slate; everything after it is set in one sans, heavy and tightly tracked where it needs to carry weight, quiet grey where it explains. The proof is not in cards or dashboards: it is a number set in bold inside a plain sentence, with a small note saying how it was measured. Structure comes from hairline rules and whitespace, the way a ledger is ruled, not from boxes.

Black and white are the main colours; slate (#0e1a24) is the one accent. It marks what is live or chosen (the signature stroke, the availability dot, the active filter, a link under the pointer) and tints the panels, so featured project cards sit on a faint slate wash. Dark mode is the same page at night, not a different world: a soft black page, off-white ink, the panels become slate itself, and the accent lifts to a pale slate-blue so text in it still reads.

Featured projects carry a small moving picture of what they do, played once on entering view and labelled "example".

Motion is a pen, not a show. The name signs itself once per visit, numbers count up once, sections rise into place once. Everything starts visible without JavaScript and goes still under reduced motion. This replaced the earlier monospace terminal look, which is not to return.

**Key Characteristics:**

- White paper and near-black ink as the main colours, neutral greys, slate as the one accent.
- A hand-signed name (Hurricane) as the only script; Geist for everything else; Geist Mono only for real data.
- Proof as bold numbers inside sentences, each with how it was measured.
- Hairline-ruled lists instead of card grids; pills for every control.
- One exponential ease-out (cubic-bezier(0.16, 1, 0.3, 1)) behind almost all motion.

## Colors

Ink and paper with neutral greys, and slate as the single accent: "live, chosen, or here", and the tint behind panels.

### Primary

- **Slate** (accent and signal in light): #0e1a24. Links on hover, the active filter chip fill, the focus ring, the caret, the signature underline stroke, the availability and nav "you are here" dots, the timeline dots, the dot-field glow, the email underline wipe. Also aliased as `--color-ok` for the status dot.
- **Night Slate** (accent in dark): #a9bccd, a pale slate-blue that keeps 4.5:1 for text on the dark page and on slate panels; it fills the active chip under dark text.
- **Night Slate Signal** (signal in dark): #5f7d96, for strokes, dots and fills without text.

### Neutral

- **Paper** (bg): the page. Also the text colour on ink buttons.
- **Panel**: a faint slate wash (#f0f3f6) for featured cards, hover fills, figure backgrounds and inline code. In dark it is slate itself (#0e1a24).
- **Hairline**: every rule, border and divider, and the resting dot-field.
- **Ink** (fg): headings, numbers, primary buttons, the signature.
- **Muted**: body prose, secondary button text, nav links at rest.
- **Dim**: labels ("Start here", "Featured"), measurement tickets, metadata, list bullets, icons at rest.

Dark theme swaps these one-for-one to Night Paper, Night Panel, Night Hairline, Night Ink, Night Muted and Night Dim (`:root[data-theme='dark']`). In dark, dim sits darker than muted; both keep 4.5:1 on bg and panel.

### Named Rules

**The One Colour Rule.** Slate is the only hue. It appears as a stroke, a dot, a hover state, the one chosen chip, and the panel tint; it never becomes a loud section fill. If a second hue seems needed, use weight or ink instead.

**The Main Colours Rule.** Black and white carry the page. Slate complements them; it does not replace them as the background in light mode or the ink in either mode.

**The Two Slates Rule (dark).** Text in the accent uses Night Slate; strokes, dots and fills without text use Night Slate Signal. Never set text in the signal on the page.

## Typography

**Signature Font:** Hurricane (self-hosted woff2, with Snell Roundhand, cursive)
**Display and Body Font:** Geist Variable (with -apple-system, Segoe UI, sans-serif)
**Data Font:** Geist Mono Variable (with ui-monospace, Menlo)

**Character:** A loose brush signature against a disciplined grotesk. Geist carries all hierarchy by weight and tracking: bold and tight (-0.04em) for headings and numbers, regular and relaxed for prose. Body text sets `ss01` and `cv11` globally.

### Hierarchy

- **Signature** (Hurricane 400, clamp(2.6rem, 11.5vw, 6.25rem), 0.95): the person's name, once on the home hero, smaller in the header pill (1.45rem to 1.7rem) and on the CV identity (2.4rem). Never used for anything but the name.
- **Display** (700, 2rem to 2.75rem, 1.05, -0.04em): section headings, with an optional mono count beside them. Case-study titles use the same weight and tracking at 2.25rem to 3rem.
- **Headline** (500, 1.35rem to 1.65rem, 1.25, -0.02em): proof sentences on the home page; the number inside is **Proof Number** (700, 1.55em, -0.045em, tabular).
- **Title** (600, 1.125rem; 1.5rem for featured projects; -0.02em): project names, job roles, post titles.
- **Body** (400, 1.0625rem, 1.625): hero prose and descriptions in muted. Long-form prose runs 1.7 to 1.75 line-height at max 65ch.
- **Label** (500, 0.875rem): small sentence-case labels in dim, button text, nav links.
- **Data** (Geist Mono 400, 0.75rem, tabular): dates, reading times, counts on chips and beside headings. Nothing else.

### Named Rules

**The Real Data Rule.** Mono is for values a machine produced: dates, counts, minutes. Never for headings, labels or decoration.

**The Number In A Sentence Rule.** A metric is never a stat tile. It is a bold number inside a plain sentence, followed by how it was measured.

## Layout

A single left-aligned column, 48rem wide (`max-w-3xl`), with 1.25rem gutters on phones and 2rem from `sm` (640px). Hero prose narrows to 38rem; long prose to 65ch. The CV is the one exception: a full 85rem sheet that splits into a 30% rail and a body column at 54rem.

Sections are spaced 4rem apart (`py-16`); the hero opens at 3.5rem to 5rem from the header. Lists are ruled rows with 1.5rem vertical padding between hairlines. Controls sit in wrapping rows with 0.75rem gaps; chips in 0.5rem gaps. Anchor jumps clear the floating header with 5.5rem of scroll padding.

On phones the header collapses to the signed name plus a menu button that opens the command palette; the dot field is hidden; the toolkit's two-column grid (13rem label, values) stacks.

## Elevation & Depth

Flat by default. Depth is reserved for things that float over the page: the header pill and the command palette. The ink call-to-action on the home hero carries a soft lift. Everything else is separated by hairlines and whitespace.

### Shadow Vocabulary

- **Float** (`0 8px 30px rgb(10 10 10 / 0.08), 0 1px 2px rgb(10 10 10 / 0.06)`; dark: `0 8px 30px rgb(0 0 0 / 0.5)` plus a faint inset top highlight): the frosted header pill, together with a 0.78-alpha paper fill and `saturate(1.6) blur(14px)` backdrop.
- **Overlay** (`0 24px 80px -20px rgb(0 0 0 / 0.45)`): the command palette dialog.
- **Lift** (`0 6px 20px rgb(0 0 0 / 0.12)`, hover `0 10px 28px rgb(0 0 0 / 0.18)`): the primary hero action, paired with a 2px rise.

### Named Rules

**The Float Only Rule.** Only surfaces that sit above the scroll (header, palette) cast shadows. Content cards use a hairline border, never a shadow.

## Shapes

Pills everywhere a hand touches: buttons, chips, tags, nav links, the theme switch, the header itself (`rounded-full`). Containers are softly rounded: featured project cards and the palette at 16px, figures and code blocks at 12px. The focus ring rounds at 6px. Bullets are 4px dots, list markers in prose are en dashes, and the signature underline is a single hand-drawn SVG curve with round caps.

## Components

### Buttons

Solid, rounded and quiet until touched.

- **Shape:** full pill, 44px tall, 20px side padding, 0.875rem text.
- **Primary:** ink fill, paper text, semibold. On the home hero it leads with a small signal dot and ends with an arrow icon that slides 2px on hover. Hover lifts the button 2px over 300ms on the expo ease.
- **Secondary:** transparent with a hairline border, ink or muted text. Hover darkens the border to 30% ink and fills with panel.
- **Focus:** a 2px accent outline at 3px offset (global).

### Chips

- **Filter chip:** 36px pill, hairline border, muted text, with a mono count. Active: accent fill, paper text and count. Pressing scales to 0.95. Hovering or focusing a chip previews the filter by dimming non-matching projects to 30% opacity; clicking re-sorts the list with FLIP motion (500ms).
- **Metric chip:** paper fill (it sits on a panel card), ink medium text, tabular. Holds a project's measured results, inside "How it works".
- **Tag chip:** panel fill or hairline border, muted text, 0.75rem. Tech tags, post tags, toolkit items (toolkit items warm to a 40% accent border on hover).

### Cards / Containers

- **Featured project:** 16px corners, hairline border, panel fill, 20px to 28px padding, no shadow. Hook in ink, a plain-English pitch in muted, technical detail behind "How it works". From 768px its preview sits in a 17rem column at right; below that, above the text. Hover darkens the border to 20% ink.
- **Project preview:** a 12px-cornered paper box inside the featured card, marked "example" at top right, `aria-hidden`. A scripted picture of the project (a scored applicant, a retry timeline, a flagged transfer, a traced payment, a policy pilot) built from rise, pop, grow and draw steps on the expo ease, played once at 50% in view. Without JavaScript or under reduced motion it shows the final frame.
- **Also built row:** title and a one-line pitch with its links, a ruled row between hairlines.
- **Case-study figures:** panel fill, hairline border, modest corners.

### Inputs / Fields

- **Command palette search:** borderless input inside the palette, accent search icon, dim placeholder, an `esc` key cap. Results are 8px-cornered rows with a highlighted active row.
- **Caret:** accent everywhere.

### Navigation

- **Header pill:** sticky 12px to 16px from the top, 56px tall, frosted paper with hairline border and Float shadow. Signed name at left (hover turns it accent), then Projects, Blog, CV, Contact as 36px pill links in muted; hover fills panel and turns ink. The current section shows a 4px signal dot under the label. Links swell like a dock under the pointer (1.08 for the hovered link, 1.03 for neighbours; off under reduced motion). The theme switch (light, dark, system) and an ink ⌘K pill close the row.
- **Footer:** centred, muted, the logo mark at 44px on top, then 44px round icon links that rise 2px on hover, and a ⌘K hint.

### Signature

The name in Hurricane with a slate SVG underline. On the first home visit in a session it signs itself: a left-to-right clip wipe over 1.7s on cubic-bezier(0.45, 0.05, 0.3, 1), then the underline draws in over 0.9s on the expo ease. Later visits show it already signed.

### Logo

The O of the signature over its slate underline (`src/components/Logo.tsx`, `public/logo.svg`): ink on paper, following the theme. On a slate tile, with a white O and a Night Slate underline, it is the browser and home-screen icon (`src/app/icon.svg`, `src/app/apple-icon.png`), drawn heavier so it reads at 16px. The header keeps the full signed name and does not repeat the mark beside it.

### Proof Row

A full-width link between hairlines: a headline sentence with a bold counting number, then the project name in ink and how it was measured in dim, then an arrow at right. Hover turns the number and arrow accent and slides the arrow 4px. Numbers count up once on entering view (1.4s exponential ease-out), with the final value in the HTML for no-JS and screen readers.

### Status Badge

A small pill with hairline border and translucent paper, muted text, and a signal dot with a soft ping. The ping is motion-safe.

### Timeline

A hairline left rule with signal dots per role (ping, motion-safe) and a dim dot for education; dates in mono at right.

### Dot Field

A faint 22px grid of hairline dots behind the hero (desktop only). Within 170px of the pointer the dots swell, push away and turn signal slate, then cool down; one intro sweep runs after the signature. Masked to an ellipse so it never shows a hard edge; skipped under reduced motion and on touch.

### Motion grammar

- **Reveal:** sections and rows below the fold rise 16px from a 6px blur over 900ms on the expo ease, staggered 50ms to 70ms. Content above the fold is never hidden.
- **Route change:** View Transitions cross-fade on `main`, out 220ms (rise 6px, blur), in 520ms.
- **Inline link:** a 1px underline at 25% ink that turns accent with its text over 200ms.
- **Contact email:** a 3px signal underline wipes in from the left on hover over 500ms.
- **Reduced motion:** every transition and animation collapses to near zero; no wipe, no count, no field, no ping.

## Do's and Don'ts

### Do:

- **Do** keep slate to strokes, dots, hover states, the one chosen control and panel tints; in dark use the accent (#a9bccd) for slate text and the signal (#5f7d96) for slate marks.
- **Do** set every metric as a bold number in a sentence, followed by how it was measured in dim text.
- **Do** separate content with hairline rules and 4rem section spacing before reaching for a card.
- **Do** make every control a pill of at least 36px (44px for primary actions).
- **Do** use cubic-bezier(0.16, 1, 0.3, 1) for state changes and reveals, and make every motion optional under prefers-reduced-motion.
- **Do** render content visible by default; motion only animates what JavaScript has hidden below the fold.

### Don't:

- **Don't** add a second accent hue or gradients, or make slate the main page colour in light mode.
- **Don't** use Hurricane for anything but the person's name.
- **Don't** use Geist Mono for headings or labels; it is for dates, counts and data only.
- **Don't** build stat tiles, bento grids or dashboard cards for proof.
- **Don't** put shadows on content cards; shadows belong to the floating header and palette.
- **Don't** bring back the monospace terminal costume (ASCII art, prompts, scanlines).
