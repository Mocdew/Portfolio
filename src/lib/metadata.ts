import type { Metadata } from 'next';
import { projects } from './data/projects';
import { site } from './data/site';

type Options = {
	/** Path of the page, used for its canonical URL. */
	path: string;
	title?: string;
	description?: string;
	/** YYYY-MM-DD. Marks the page as an article. */
	published?: string;
	/** A 1200×630 PNG or JPG under /public. Defaults to the site-wide card. */
	image?: { src: string; alt: string };
	/** Advertise the RSS feed, for the blog pages. */
	feed?: boolean;
};

/** Title, description, canonical URL and social preview tags for one page. */
export function pageMetadata({
	path,
	title,
	description = site.description,
	published,
	image,
	feed
}: Options): Metadata {
	const fullTitle = title ? `${title} | ${site.name}` : `${site.name} | ${site.role} for fintech`;
	const canonical = new URL(path, site.url).href;
	// The default card: regenerate with `pnpm og` (scripts/og-image.ts) when the name or
	// description changes.
	const card = {
		url: new URL(image?.src ?? '/og.png', site.url).href,
		alt: image?.alt ?? `${site.name}, ${site.role}`
	};
	return {
		title: fullTitle,
		description,
		authors: [{ name: site.name }],
		alternates: {
			canonical,
			...(feed && {
				types: { 'application/rss+xml': [{ url: '/rss.xml', title: `${site.name}: Blog` }] }
			})
		},
		openGraph: {
			...(published
				? { type: 'article', publishedTime: published, authors: [site.name] }
				: { type: 'website' }),
			siteName: site.name,
			title: fullTitle,
			description,
			url: canonical,
			locale: 'en_US',
			images: [{ ...card, width: 1200, height: 630 }]
		},
		twitter: { card: 'summary_large_image', title: fullTitle, description, images: [card] }
	};
}

export function caseStudyMetadata(slug: string, summary: string) {
	const project = projects.find((p) => p.slug === slug)!;
	return pageMetadata({
		path: `/projects/${slug}`,
		title: `${project.title} case study`,
		description: `${project.hook} ${summary}`
	});
}
