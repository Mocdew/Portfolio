// Shared by the blog pages and the post loader in posts.ts.

/** Frontmatter at the top of every file in src/content/blog. */
export type PostMeta = {
	title: string;
	/** One or two sentences, shown in the post list and used as the social preview text. */
	description: string;
	/** Publication date, YYYY-MM-DD. */
	date: string;
	tags: string[];
	/** Drafts show up in `pnpm dev` but are left out of the build. */
	draft?: boolean;
	/** Link-preview image for LinkedIn, X etc.: a 1200×630 PNG or JPG under /public, e.g.
	 * /blog/<slug>/preview.png. Without one, the site-wide /og.png is used. */
	image?: string;
	/** Describes `image` for screen readers. Required when `image` is set. */
	imageAlt?: string;
};

export type Post = PostMeta & {
	/** The file name without `.md`, used as the URL: /blog/<slug>. */
	slug: string;
	/** Estimated reading time in whole minutes. */
	minutes: number;
};

const inWords = (date: string, parts: Intl.DateTimeFormatOptions) =>
	new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { ...parts, timeZone: 'UTC' });

/** "23 Dec 2026" */
export const formatDate = (date: string) =>
	inWords(date, { day: 'numeric', month: 'short', year: 'numeric' });

/** "Dec 2026" */
export const formatMonth = (date: string) => inWords(date, { month: 'short', year: 'numeric' });
