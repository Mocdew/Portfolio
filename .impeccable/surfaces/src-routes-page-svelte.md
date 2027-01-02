---
version: 1
slug: "src-routes-page-svelte"
primary_target: "src/app/page.tsx"
related_targets: ["src/app/layout.tsx","src/app/globals.css","src/components/home/Home.tsx"]
---

# Home page (and site shell)

Scope: `/` home page plus the shared shell (header, footer, tokens) that every route inherits. Visitor mode: Experience (a portfolio: the work leads). Audience: recruiters/hiring managers and founders/clients, equally. Action: read a case study, view the CV, or get in touch. Constraints: keep the ids, regions and links the e2e suite relies on, and the old `/#<project>` links; WCAG AA in dark and light; everything honours prefers-reduced-motion.

## Direction contract

THESIS: A plain black laptop lid, covered in stickers that say whose it is. Small, quiet type in one narrow column; the only loud things are the work and the stickers. It replaced a white page with a hand-signed name, and a terminal costume before that.

OWN-WORLD: Near-black ground (white in the light theme), white text and two greys, the reader's own system type at 13.5px. Every project has slow-moving colours of its own. A yellow marker on one sentence, blue for data. Hairlines and space instead of boxes.

STORY: The visitor reads who Olumide is in two short paragraphs, can narrow the page to credit, payments or fraud, then runs along the project cards, each led by one number and how it was measured. Below: toolkit, experience, smaller projects, writing, and the naira played as music. They leave through a case study, the CV or an email.

FIRST VIEWPORT: The 560px column, centred. Header: logo, first name in Georgia italic, plain links. Two paragraphs, the switch, and the top of the project cards running off the right edge. Stickers in both margins on wide screens. The theme button in the top right corner.

FORM: pinned by the user to a reference site, in its style, type and colours, with the user's own content. Before that they turned down minimal designs, and a black-and-white version.

SIGNATURE INTERACTION AND MOTION GRAMMAR: The switch changes the whole page at once, stickers included. Stickers can be picked up and moved. Project colours drift while on screen. The header, introduction and cards rise 12px on load; pages cross-fade. Reduced motion: colours and stickers hold still, everything else changes at once.

## Unresolved

- No headshot exists; none is invented.
- The browser icon and the link-preview image still come from the white, signed design.
