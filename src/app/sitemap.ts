import type { MetadataRoute } from 'next';
import { caseStudyHref, projects } from '@/lib/data/projects';
import { site } from '@/lib/data/site';
import { getPosts } from '@/lib/posts';

export const dynamic = 'force-static';

const url = (path: string) => new URL(path, site.url).href;

/** Every public page. */
export default function sitemap(): MetadataRoute.Sitemap {
	const posts = getPosts();
	return [
		{ url: url('/') },
		{ url: url('/projects') },
		{ url: url('/why-hire-me') },
		{ url: url('/cv') },
		{ url: url('/blog'), lastModified: posts[0]?.date },
		...projects.filter((p) => p.caseStudy).map((p) => ({ url: url(caseStudyHref(p)) })),
		...posts.map((post) => ({ url: url(`/blog/${post.slug}`), lastModified: post.date }))
	];
}
