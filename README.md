# Olumide Erinfolami: Portfolio

Personal portfolio: machine learning projects for fintech, a "why hire me" page and a web CV with a PDF download.

Built with SvelteKit 2 (Svelte 5), TypeScript and Tailwind CSS v4. Every page is prerendered to static HTML with `@sveltejs/adapter-static` and hosted on Vercel.

## Editing content

| What                                   | Where                                  |
| -------------------------------------- | -------------------------------------- |
| Project cards                          | `src/lib/data/projects.ts`             |
| Name, links, email, skills, experience | `src/lib/data/site.ts`                 |
| Home page layout and copy              | `src/routes/+page.svelte`              |
| Why hire me page                       | `src/routes/why-hire-me/+page.svelte`  |
| Web CV                                 | `src/routes/cv/+page.svelte`           |
| Blog posts                             | `src/content/blog/<slug>.md`           |
| Résumé PDF                             | `static/Olumide_Erinfolami_Resume.pdf` |

Each post starts with frontmatter (`title`, `description`, `date: YYYY-MM-DD`, `tags: [..]`,
optional `draft: true`). The file name becomes the URL, and the build fails on missing or
malformed fields. For a custom link preview on LinkedIn or X, add
`image: /blog/<slug>/preview.png` (a 1200×630 PNG or JPG in `static/`) and `imageAlt`. Drafts show in `pnpm dev` only. Code fences are highlighted at build time;
add a language to the list in `vite.config.ts` before using it.

The résumé in `static/` is public. Keep its contact details in sync with the web CV when replacing it.

## Email subscribers

Readers can sign up on the blog page and under each post. Buttondown (free up to 100
subscribers) stores the list, sends the confirmation email and handles unsubscribes.

1. Create a newsletter at [buttondown.com](https://buttondown.com) and put its username in
   `newsletter` in `src/lib/data/site.ts`. The form stays hidden while that is `null`.
2. Create an API key with sending access at buttondown.com/keys and add it to the GitHub repository as
   the secret `BUTTONDOWN_API_KEY` (Settings → Secrets and variables → Actions).

After that, any push to `main` that adds a post, or removes `draft: true` from one, runs
`.github/workflows/notify-subscribers.yml`. It waits until the post is live on Vercel, then emails
subscribers the title, description, preview image and a link. To send one by hand, open
Actions → Notify subscribers → Run workflow and enter the post's slug. To preview the email
locally, run `node scripts/notify-subscribers.ts --dry-run src/content/blog/<slug>.md`.

## LendTrial

The case study at `/projects/lendtrial` explains the policy replay and simulated rollout.
Run [LendTrial](https://mocdew.github.io/LendTrial/) in your browser. The
[standalone repository](https://github.com/Mocdew/LendTrial) contains the simulator and the
Can I borrow.ai score exporter.

## Development

Requires Node.js 22+ and pnpm.

```sh
pnpm install
pnpm dev          # http://localhost:5173
pnpm build        # static site in ./build
pnpm preview      # serve the production build
```

## Checks

```sh
pnpm lint         # prettier + eslint
pnpm check        # svelte-check (types)
pnpm test:unit -- --run
pnpm exec playwright test   # end-to-end; set PW_CHANNEL=msedge to use the installed Edge
```

## Deployment

Pushing to `main` deploys to production on Vercel; other branches get preview URLs. The Vercel project uses the SvelteKit preset with default settings.
