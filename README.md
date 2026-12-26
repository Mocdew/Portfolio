# Olumide Erinfolami: Portfolio

Personal portfolio: machine learning projects for fintech, a "why hire me" page and a web CV with a PDF download.

Built with Next.js 16 (App Router, React 19), TypeScript and Tailwind CSS v4. Every page is prerendered to static HTML at build time and hosted on Vercel.

## Editing content

| What                                    | Where                          |
| --------------------------------------- | ------------------------------ |
| Project cards                           | `src/lib/data/projects.ts`     |
| Name, links, email, skills, experience  | `src/lib/data/site.ts`         |
| Home page layout and copy               | `src/app/page.tsx`             |
| Why hire me page                        | `src/app/why-hire-me/page.tsx` |
| Web CV                                  | `src/app/cv/page.tsx`          |
| Blog posts                              | `src/content/blog/<slug>.md`   |
| Résumé PDF (rebuild with `pnpm resume`) | `scripts/resume.ts`            |

Each post starts with frontmatter (`title`, `description`, `date: YYYY-MM-DD`, `tags: [..]`,
optional `draft: true`). The file name becomes the URL, and the build fails on missing or
malformed fields. For a custom link preview on LinkedIn or X, add
`image: /blog/<slug>/preview.png` (a 1200×630 PNG or JPG in `public/`) and `imageAlt`. Drafts show in `pnpm dev` only. Code fences are highlighted at build time;
add a language to the list in `src/lib/markdown.ts` before using it.

The résumé in `public/` is public. Keep its contact details in sync with the web CV when replacing it.

## LendTrial

The case study at `/projects/lendtrial` explains the policy replay and simulated rollout.
Run [LendTrial](https://mocdew.github.io/LendTrial/) in your browser. The
[standalone repository](https://github.com/Mocdew/LendTrial) contains the simulator and the
Can I borrow.ai score exporter.

## Development

Requires Node.js 22+ and pnpm.

```sh
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # production build in ./.next
pnpm start        # serve the production build
```

## Checks

```sh
pnpm lint         # prettier + eslint
pnpm check        # TypeScript
pnpm test:unit -- --run
pnpm exec playwright test   # end-to-end; set PW_CHANNEL=msedge to use the installed Edge
```

## Deployment

Pushing to `main` deploys to production on Vercel; other branches get preview URLs. `vercel.json` sets the Next.js preset, which overrides the framework chosen in the Vercel dashboard.
