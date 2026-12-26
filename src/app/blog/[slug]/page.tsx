import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Fragment } from 'react';
import { Icon } from '@/components/Icon';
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
		<article className="py-16 sm:py-20">
			<Link href="/blog" className="text-sm text-muted hover:text-fg">
				← all posts
			</Link>
			<p className="mt-10 flex flex-wrap items-center gap-x-2 text-xs text-dim tabular-nums">
				<time dateTime={post.date}>{formatDate(post.date)}</time> <span aria-hidden="true">·</span>{' '}
				<span>{post.minutes} min read</span>{' '}
				{post.draft && (
					<span className="rounded-full border border-accent/40 px-2 text-accent">draft</span>
				)}
			</p>
			<h1 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-fg sm:text-4xl">
				{post.title}
			</h1>
			<p className="mt-4 max-w-prose font-sans text-lg leading-relaxed text-muted">
				{post.description}
			</p>
			<ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Tags">
				{post.tags.map((tag) => (
					<li key={tag} className="rounded-full bg-panel px-2.5 py-0.5 text-xs text-muted">
						{tag}
					</li>
				))}
			</ul>
			<PostBody key={slug} html={html} />
			<footer className="mt-16 border-t border-hairline pt-8">
				{(newer || older) && (
					<nav aria-label="More posts" className="grid gap-4 sm:grid-cols-2">
						{(
							[
								['Newer', newer],
								['Older', older]
							] as const
						).map(([label, other]) => (
							<Fragment key={label}>
								{other && (
									<Link
										href={`/blog/${other.slug}`}
										className={`group rounded-md border border-hairline p-4 transition-colors hover:border-accent ${label === 'Older' ? 'sm:col-start-2 sm:text-right' : ''}`}
									>
										<span className="block text-xs text-dim">
											{label === 'Newer' ? '← Newer' : 'Older →'}
										</span>{' '}
										<span className="mt-1 block font-semibold text-fg group-hover:text-accent">
											{other.title}
										</span>
									</Link>
								)}
							</Fragment>
						))}
					</nav>
				)}
				<div className="mt-8 flex flex-wrap gap-3 text-sm">
					<a
						href={`mailto:${site.email}`}
						className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 font-semibold text-bg transition-transform duration-300 ease-out-expo hover:-translate-y-0.5"
					>
						<Icon name="mail" size={15} /> Talk to me about this
					</a>
					<Link
						href="/#projects"
						className="inline-flex items-center rounded-full border border-hairline px-5 py-2.5 text-muted hover:border-muted hover:text-fg"
					>
						See the projects
					</Link>
				</div>
			</footer>
		</article>
	);
}
