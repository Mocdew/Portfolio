---
name: Olumide Erinfolami
description: A black page of small, quiet type, where the only loud things are the work and the stickers.
colors:
  bg: '#0e0e0e'
  card: '#151515'
  panel: '#171717'
  hairline: 'rgb(255 255 255 / 0.1)'
  fg: '#ffffff'
  muted: '#b6b6b6'
  dim: '#888888'
  accent: '#35b2f7'
  mark: '#facc15'
  on-mark: '#09090b'
  light-bg: '#ffffff'
  light-card: '#ffffff'
  light-panel: '#f6f6f6'
  light-hairline: 'rgb(0 0 0 / 0.08)'
  light-fg: '#0e0e0e'
  light-muted: '#4f4f4f'
  light-dim: '#707070'
  light-accent: '#1a6fa8'
  light-mark: '#fde047'
  light-on-mark: '#111827'
  logo: '#0329b4'
typography:
  title:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', Inter, 'Segoe UI', Roboto, sans-serif"
    fontSize: 'clamp(2.75rem, 11.3vw, 5rem)'
    fontWeight: 600
    lineHeight: 0.95
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', Inter, 'Segoe UI', Roboto, sans-serif"
    fontSize: 'clamp(2.25rem, 9vw, 4rem)'
    fontWeight: 600
    lineHeight: 1.05
  section:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', Inter, 'Segoe UI', Roboto, sans-serif"
    fontSize: '1.65rem'
    fontWeight: 600
    lineHeight: 1.25
  entry:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', Inter, 'Segoe UI', Roboto, sans-serif"
    fontSize: '21.6px'
    fontWeight: 600
    lineHeight: '28px'
  article:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', Inter, 'Segoe UI', Roboto, sans-serif"
    fontSize: '1.04rem'
    fontWeight: 400
    lineHeight: 1.85
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', Inter, 'Segoe UI', Roboto, sans-serif"
    fontSize: '13.5px'
    fontWeight: 400
    lineHeight: '21px'
  small:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', Inter, 'Segoe UI', Roboto, sans-serif"
    fontSize: '12.48px'
    fontWeight: 400
    lineHeight: '21px'
  stat:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', Inter, 'Segoe UI', Roboto, sans-serif"
    fontSize: '17px'
    fontWeight: 700
    letterSpacing: '-0.01em'
    fontFeature: "'tnum'"
  name:
    fontFamily: "Georgia, 'Times New Roman', serif"
    fontSize: '21.6px'
    fontWeight: 400
    lineHeight: 1
  code:
    fontFamily: "'Geist Mono Variable', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: '0.85rem'
    fontWeight: 400
    lineHeight: 1.6
rounded:
  mark: '3px'
  focus: '4px'
  card: '8px'
  stat: '12px'
  menu: '16px'
  pill: '999px'
spacing:
  chip-gap: '6px'
  row: '10px'
  card-gap: '14px'
  card: '18px'
  section: '36px'
  gutter-mobile: '16px'
  gutter: '24px'
  column: '560px'
  wide: '720px'
components:
  button:
    backgroundColor: '{colors.fg}'
    textColor: '{colors.bg}'
    rounded: '{rounded.pill}'
    padding: '0 20px'
    height: '44px'
  chip:
    backgroundColor: 'transparent'
    textColor: '{colors.dim}'
    rounded: '{rounded.pill}'
    padding: '0 14px'
    height: '35px'
  chip-picked:
    backgroundColor: '{colors.fg}'
    textColor: '{colors.bg}'
  pill:
    backgroundColor: 'transparent'
    textColor: '{colors.fg}'
    rounded: '{rounded.pill}'
    padding: '3px 8px'
  row:
    backgroundColor: 'transparent'
    textColor: '{colors.fg}'
    rounded: '{rounded.card}'
    padding: '10px'
  row-hover:
    backgroundColor: '{colors.panel}'
  work-card:
    textColor: '#ffffff'
    rounded: '{rounded.card}'
    padding: '18px'
    width: '240px'
    height: '296px'
  stat:
    backgroundColor: 'rgb(10 10 10 / 0.56)'
    textColor: '#ffffff'
    typography: '{typography.stat}'
    rounded: '{rounded.stat}'
    padding: '0 14px'
    height: '48px'
  quick-menu:
    backgroundColor: '{colors.bg}'
    textColor: '{colors.fg}'
    rounded: '{rounded.menu}'
    width: '32rem'
---

# Design System: Olumide Erinfolami

## Overview

**Creative North Star: "The Stickered Laptop"**

A plain black laptop lid, covered in stickers that say whose it is. The page is one narrow column of small type in white and greys. Colour turns up in two places only: behind the work, where every project has slow-moving colours of its own, and on the stickers down both sides, which you can pick up and move. The rest stays quiet so that the numbers get read.

Dark comes first. Light is the same page on white, one press of the half-filled circle away. Printed pages always use the light colours.

The look follows a reference site its owner picked. The stickers, the moving colours and the code were made for this site. It replaced a white page with a hand-signed name, and before that a monospace terminal; neither is to come back.

**Key Characteristics:**

- Black, white and two greys everywhere. Colour belongs to the projects and the stickers.
- One 560px column of the reader's own system type at 13.5px.
- Lists are rows: a name on the left, a date or a few words on the right.
- Every project card shows one number, and the words under it say how it was measured.
- One yellow highlight, on the one sentence to remember.

## Colors

Near-black and white with two greys. Each token has a dark value (the default) and a light one, set in `src/app/globals.css`.

### Primary

- **Fg** (white in dark, near-black in light): names, headings, the main button and whatever is picked in a row of chips or tabs.
- **Accent** (a clear blue): data only. Bars, charts and results in the demos and case studies.
- **Mark** (marker yellow): the highlighted sentence on the home page, and selected text.

### Neutral

- **Bg**, **Card** and **Panel**: the page, then two small steps up for the player, demos, inline code and a row under the pointer.
- **Hairline**: every rule and border, as see-through white or black so that it works on any of the three.
- **Muted**: running text.
- **Dim**: section labels, dates, notes and links that wait to be reached for.

### Project colours

Each project has eight: four for the top and four deeper ones for the bottom, where the words sit. They drift slowly behind a fine grain. The list is in `src/lib/ink.ts`; a project keeps its colours on its card, on the projects page and on its case study.

### Named Rules

**The Colour Belongs To The Work Rule.** Strong colour sits behind a project or on a sticker. Headings, buttons, chips and links stay black, white and grey.

**The One Highlight Rule.** The yellow marker goes on one sentence of the home page, once.

**The Readable Words Rule.** White words sit on the moving colours, so nothing behind them may be brighter than `CAP` in `src/lib/ink.ts`. That keeps the contrast above 4.5:1 at every moment of the movement.

## Typography

**Font:** the reader's own system face (San Francisco on Apple devices)
**Code Font:** Geist Mono Variable
**Name Font:** Georgia italic

**Character:** Small and plain, with one very large line at the top of each inner page. Weight and the two greys do the rest.

### Hierarchy

- **Title** (600, 44px to 80px, 0.95): the one big line on Projects, Writing, Why hire me and the 404 page.
- **Headline** (600, 36px to 64px, 1.05): case-study and post titles, and the name on the CV.
- **Section** (600, 1.65rem, 1.25): headings inside an article. Sub-headings are 1.3rem.
- **Entry** (600, 21.6px, 28px): a project, post or reason in a list.
- **Article** (400, 1.04rem, 1.85): posts and case studies, in fg.
- **Body** (400, 13.5px, 21px): everything else, in muted. Passages of several lines open up to 24.3px.
- **Small** (400, 12.48px): dates, notes and the footer. Pills are a touch smaller (12.16px).
- **Stat** (700, 17px, tabular): the number on a project.

### Named Rules

**The Lowercase Label Rule.** The small labels over a section ("selected work", "toolkit", "experience") are lowercase, dim and body size. Headings that are sentences or names keep their capitals.

**The Georgia Rule.** Georgia sets the first name in the header and nothing else.

**The Real Data Rule.** Mono is for code and record numbers, never for labels or decoration.

## Layout

One centred column, 560px wide, with 16px either side on phones and 24px from 768px. Home sections sit 36px apart. The project cards start level with the column and run off the right edge of the window, with arrows to move them. In articles, tables, pictures and demos widen to 720px from 768px (`.wide`).

The stickers hang in the margins from 1041px up. Narrower screens never download them. On phones the menu wraps under the name, and names and notes in a row stack.

## Elevation & Depth

Flat. Hairlines and space separate things. A shadow means that something lies on top of something else.

### Shadow Vocabulary

- **Sticker** (`drop-shadow(0 16px 24px rgb(0 0 0 / 0.65))`; lighter in light, with a hairline round the edge): stickers only.
- **Tile** (`0 16px 34px rgb(0 0 0 / 0.22)`): the stat tile and the small preview on a project's colours, and the toast.
- **Picked** (`0 8px 18px rgb(0 0 0 / 0.12)`): the chosen part of the home page switch.
- **Overlay** (`0 24px 80px -20px rgb(0 0 0 / 0.45)`): the quick menu.

### Named Rules

**The On Top Rule.** Cards, rows and demos never cast a shadow. Only what lies on them does.

## Shapes

What you press is a pill or a circle. What holds something has 8px corners. The stat tile has 12px and the quick menu 16px. The focus ring is 2px of fg, 3px away.

## Components

### Buttons

One kind: a solid fg pill, 44px tall, for asking for something (email me, take the PDF). It fades slightly on hover. Everything else that leads somewhere is a link: underlined with a hairline in text (`.link`), or dim until pointed at (`.quiet`).

### Chips

- **Filter chip:** 35px pill with a hairline border, dim text and a count. The picked one is solid fg. "All" comes first. Used on Projects and Writing.
- **Pill:** a small bordered pill that does nothing when pressed: tools, results, tags.

### View Switch

Four equal parts in one pill under the introduction: All, Credit, Payments, Fraud. It changes the second paragraph, the cards, the toolkit, the smaller projects, the posts and the stickers. What each view keeps is in `src/lib/data/home.ts`.

### Cards

- **Work card:** 240px wide (up to 300px on phones), at least 296px tall. The project's colours fill it. The number sits on a dark glass tile at the top; the name, a hook and the proof sit at the bottom in white. It lifts 2px on hover. Tabbing to one brings it fully into view.
- **Banner:** the same colours and number across the column, at the top of a project entry and a case study. On the projects page, five of them show a small scripted picture of what the project does instead of its number, marked "example".

### Rows

A name in fg and a note in dim on one line, sometimes with a sentence below. Rows that are links fill with panel under the pointer.

### Project Entries

Banner, area, name, one or two plain sentences, links. "How it works" and "Try interactive UI" open in place.

### Demos

A panel with a hairline border, pill tabs and fg outlines round what is picked. Blue marks the results. Each says that it is an example or a simulation.

### Naira Player

A music player with one track: 66 years of the dollar rate as notes. The card opens the post it comes from. It only makes a sound when asked.

### Stickers

White-edged drawings tilted a few degrees: the tools behind the projects, and things from the work (a Lagos danfo, a card machine, a FAKE stamp, a barcode that reads HIRE OLUMIDE). They float a little and can be dragged. Decoration only, hidden from screen readers.

### Navigation

- **Header:** the logo in a white circle, the first name in Georgia italic tilted 8 degrees, then plain links. It scrolls away with the page. The current section is in fg.
- **Theme button:** a half-filled circle in the top right corner, always dark or light. It stays on screen from 768px.
- **Quick menu (⌘K):** jumps to any page, case study or main project, copies the email address and sets the theme, including "match the system". The footer has a button for it.

### Motion

- The header, introduction and cards rise 12px as a page loads (550ms).
- Page changes cross-fade (160ms out, 420ms in).
- Hover and press take 180ms to 200ms.
- Under reduced motion the colours and stickers hold still, and everything else changes at once.

## Do's and Don'ts

### Do:

- **Do** give every new project colours of its own, and check that white words stay readable on them.
- **Do** put one number on a card and say in the same card how it was measured.
- **Do** build lists from rows with a name and a note before reaching for a box.
- **Do** keep chips, tabs and players disabled until they work, and give small controls a larger area to press.

### Don't:

- **Don't** colour headings, buttons, chips or links.
- **Don't** add a second highlight to a page.
- **Don't** put a shadow on a card.
- **Don't** make anything depend on the stickers: phones and screen readers never get them.
- **Don't** bring back the signed name in brush script or the terminal look.
