import Link from 'next/link';
import { formatDate, type Post } from '@/lib/blog';

export function PostList({ posts, headingLevel = 3 }: { posts: Post[]; headingLevel?: 2 | 3 }) {
	const Heading = headingLevel === 2 ? 'h2' : 'h3';
	return (
		<ol className="divide-y divide-hairline border-y border-hairline">
			{posts.map((post) => (
				<li key={post.slug}>
					<article className="group relative py-6 transition-transform duration-500 ease-out-expo hover:translate-x-1">
						<p className="flex flex-wrap items-center gap-x-2 font-mono text-xs text-dim tabular-nums">
							<time dateTime={post.date}>{formatDate(post.date)}</time>{' '}
							<span aria-hidden="true">·</span> <span>{post.minutes} min read</span>{' '}
							{post.draft && (
								<span className="rounded-full border border-accent/40 px-2 text-accent">draft</span>
							)}
						</p>
						<Heading className="mt-1.5 text-lg font-semibold tracking-[-0.02em] text-fg transition-colors group-hover:text-accent">
							{/* The link covers the whole row, so the full card is clickable. */}
							<Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
								{post.title}
							</Link>
						</Heading>
						<p className="mt-1.5 max-w-prose text-[0.95rem] leading-relaxed text-muted">
							{post.description}
						</p>
						<ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tags">
							{post.tags.map((tag) => (
								<li key={tag} className="rounded-full bg-panel px-2.5 py-0.5 text-xs text-muted">
									{tag}
								</li>
							))}
						</ul>
					</article>
				</li>
			))}
		</ol>
	);
}
