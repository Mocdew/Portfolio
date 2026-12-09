---
version: 1
slug: "src-routes-page-svelte"
primary_target: "src/routes/+page.svelte"
related_targets: ["src/routes/+layout.svelte","src/routes/layout.css"]
---

# Home page (and site shell)

Scope: `/` home page plus the shared shell (header, footer, tokens) that every route inherits. Visitor mode: Experience (a portfolio: the work leads). Audience: recruiters/hiring managers and founders/clients, equally. Action: read a case study, view the CV, or get in touch. Constraints: keep every existing id, region and link the e2e suite relies on; WCAG AA in light and dark; everything honours prefers-reduced-motion.

## Direction contract

THESIS: A plain white page that a person signed by hand, where the proof is set in bold numbers inside plain sentences. It refuses both the terminal costume the site had and the bento-grid dev portfolio.

OWN-WORLD: White ground, near-black ink, warm-neutral greys for prose, and one colour only: Nigerian green, used for the signature underline, live numbers, the status dot, links on hover and the active filter. Hand-signed display name in a bold brush script (Hurricane); everything else in Geist, heavy and tightly tracked for numbers and headings, Geist Mono only for real data (dates, metric values in chips). Hairline rules, soft offset shadows, generous whitespace, no cards-as-structure on the hero.

STORY: The visitor sees the name sign itself, reads one sentence about what Olumide builds, sees three proof sentences whose numbers count up and link to case studies, then scans a filterable project list, the experience timeline, toolkit and writing, and leaves through Get in touch, the CV, or a case study.

FIRST VIEWPORT: Left-aligned column ~46rem wide. Floating pill header at top (name, Projects, Blog, CV, Contact, theme, ⌘K). Status pill with a green pulse. The signed name at ~5.5rem with a green underline stroke drawing beneath it. Two grey sentences with underlined inline links. "Start here": three proof rows, each a big bold counting number plus a plain sentence and a ticket of origin (test set / simulation / leaderboard), each row a link. Primary action: a solid ink "Get in touch" pill, then "View CV". Behind the hero, a faint cursor-reactive dot field that greens near the pointer.

FORM: user-pinned reference, revamped. seed: none (pinned) "use this as reference, but give it a revamp: https://bolabanjo.com/" and "Make it plain and bold, not too many colors".

SIGNATURE INTERACTION AND MOTION GRAMMAR: The name signs itself on first load (left-to-right mask wipe with a pen-speed ease, then the green underline strokes in). Numbers count up once when they enter view. Sections rise 16px with a slight blur-to-sharp on first reveal, staggered 60ms, exponential ease-out (cubic-bezier(0.16,1,0.3,1)), from an already-visible default without JS. Project filters re-sort the list with FLIP motion. Route changes cross-fade through the View Transitions API. Header links magnify slightly on hover like a dock. Reduced motion: no wipe, no counting, no field, instant state changes.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

- No headshot exists; none is invented.
