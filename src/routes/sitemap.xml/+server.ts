import { caseStudyHref, projects } from '$lib/data/projects';
import { site } from '$lib/data/site';
import { posts } from '$lib/server/posts';

export const prerender = true;

// Every public page. /projects/limit-rehearsal is left out on purpose: it only redirects to
// /projects/lendtrial and points its canonical there.
export const GET = () => {
	const pages: { path: string; lastmod?: string }[] = [
		{ path: '/' },
		{ path: '/why-hire-me' },
		{ path: '/cv' },
		{ path: '/blog', lastmod: posts[0]?.date },
		...projects.filter((p) => p.caseStudy).map((p) => ({ path: caseStudyHref(p) })),
		...posts.map((post) => ({ path: `/blog/${post.slug}`, lastmod: post.date }))
	];

	const urls = pages
		.map(({ path, lastmod }) => {
			const loc = new URL(path, site.url).href;
			return `
	<url>
		<loc>${loc}</loc>${lastmod ? `\n\t\t<lastmod>${lastmod}</lastmod>` : ''}
	</url>`;
		})
		.join('');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}
</urlset>
`;
	return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
