import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PostBody } from '@/components/PostBody';
import { formatDate } from '@/lib/blog';
import { site } from '@/lib/data/site';
import { renderMarkdown } from '@/lib/markdown';
import { pageMetadata } from '@/lib/metadata';
import { getPostBody, getPosts } from '@/lib/posts';

type Props = { params: Promise<{ slug: string }> };

// Prerender every post, and answer 404 for anything else.
export const dynamicParams = false;
export const generateStaticParams = () => getPosts().map(({ slug }) => ({ slug }));

async function findPost(params: Props['params']) {
	const { slug } = await params;
	const posts = getPosts();
	const i = posts.findIndex((p) => p.slug === slug);
	if (i === -1) notFound();
	// The list is newest first, so the next-newer post sits one place earlier.
	return { slug, post: posts[i], newer: posts[i - 1], older: posts[i + 1] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { slug, post } = await findPost(params);
	return pageMetadata({
		path: `/blog/${slug}`,
		title: post.title,
		description: post.description,
		published: post.date,
		image: post.image ? { src: post.image, alt: post.imageAlt! } : undefined,
		feed: true
	});
}

export default async function BlogPost({ params }: Props) {
	const { slug, post, newer, older } = await findPost(params);
	const html = await renderMarkdown(getPostBody(slug));

	return (
		<article>
			<Link href="/blog" className="link text-[15.2px]">
				Back to writing
			</Link>
			<header className="mt-6 mb-10 grid gap-4 border-b border-hairline pb-10">
				<p className="text-[14.08px] text-dim tabular-nums">
					<time dateTime={post.date}>{formatDate(post.date)}</time>, {post.minutes} min read
					{post.draft && ', draft'}
				</p>
				<h1 className="headline">{post.title}</h1>
				<p className="text-[1.08rem] leading-[1.8] text-dim">{post.description}</p>
				<ul className="flex flex-wrap gap-1.5" aria-label="Tags">
					{post.tags.map((tag) => (
						<li key={tag} className="pill">
							{tag}
						</li>
					))}
				</ul>
			</header>
			<PostBody key={slug} html={html} />
			<footer className="mt-12 border-t border-hairline pt-8">
				<nav aria-label="More posts">
					<ul className="grid gap-0.5">
						{(
							[
								['Newer', newer],
								['Older', older]
							] as const
						).map(
							([label, other]) =>
								other && (
									<li key={label}>
										<Link href={`/blog/${other.slug}`} className="row">
											<span className="grid gap-1 md:grid-cols-[104px_minmax(0,1fr)] md:gap-4">
												<span className="text-dim">{label}</span>{' '}
												<span className="font-semibold text-fg">{other.title}</span>
											</span>
										</Link>
									</li>
								)
						)}
					</ul>
				</nav>
				<div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
					<a href={`mailto:${site.email}`} className="button">
						Talk to me about this
					</a>
					<Link href="/projects" className="link text-[15.2px]">
						See the projects
					</Link>
				</div>
			</footer>
		</article>
	);
}
