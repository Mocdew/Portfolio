# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, weighted equally (confirmed):

- **Recruiters and hiring managers** at fintechs and startups hiring machine learning engineers. They skim fast, usually from a link in an application or LinkedIn, and look for proof: shipped work, real numbers, readable code.
- **Founders and clients** who might hire Olumide for freelance or contract ML work. They want to know he can take a messy business problem (credit, payments, forecasting) to a working, tested system.

## Product Purpose

A personal portfolio for Olumide Erinfolami, a machine learning engineer in Lagos focused on applied ML for fintech. It exists to turn a visit into a conversation: an email, a LinkedIn message, a CV download or an interview. Success is a visitor who understands within seconds what he builds and has a clear next step.

## Positioning

He builds machine learning for fintech and ships it as software: APIs, tests and model cards, not just notebooks. Every number on the site is measured on held-out data or labelled as simulation.

## Operating Context

- Home page with a short introduction, a switch that narrows the page to credit, payments or fraud, project cards, toolkit, experience, smaller projects, latest writing and a player that turns the naira's history into music.
- Every project in detail at `/projects`, case-study pages under `/projects/*`, a blog with Markdown posts, a web CV at `/cv` plus a PDF résumé, and a `/why-hire-me` page.
- A ⌘K quick menu, dark and light themes (dark first; the quick menu can follow the system instead), RSS and sitemap.

## Capabilities and Constraints

- Next.js 16 (App Router) + React 19, Tailwind CSS v4, prerendered and hosted on Vercel.
- Playwright e2e tests (with axe accessibility checks) and Vitest unit tests must keep passing.
- Requested features (confirmed): project filter chips, an interactive home page and page transitions.

## Brand Commitments

- Name: Olumide Erinfolami. Role: Machine Learning Engineer, fintech.
- Voice: plain, direct, slightly self-aware; claims backed by numbers; honest about limits ("in simulation", "test set").
- The look was redone in January 2027 after a reference site the user picked: a dark page, small type, and colour kept to the project cards and stickers (see DESIGN.md). The user turned down minimal designs and a black-and-white version on the way.

## Evidence on Hand

- Projects, metrics and descriptions: `src/lib/data/projects.ts`.
- Experience, education and skills: `src/lib/data/site.ts`.
- Real charts and screenshots: `public/projects/*.webp`, blog figures under `public/blog/`.
- Résumé PDF: `public/Olumide_Erinfolami_Resume.pdf`.
- No testimonials, client logos or headshot exist. Do not invent them.

## Product Principles

1. Proof before pitch: show the measured result, then the claim.
2. Every number is real and labelled with how it was measured.
3. One clear next step on every screen: read a case study, see the CV, or get in touch.
4. Fast and accessible for every visitor, including reduced-motion and keyboard users.

## Accessibility & Inclusion

WCAG AA contrast in both themes, full keyboard access, and every animation disabled or reduced under `prefers-reduced-motion` (existing axe checks in the e2e suite enforce part of this).
