import Link from 'next/link';
import { PostFilter } from '@/components/PostFilter';
import { site } from '@/lib/data/site';
import { pageMetadata } from '@/lib/metadata';
import { getPosts } from '@/lib/posts';

export const metadata = pageMetadata({
	path: '/blog',
	title: 'Blog',
	description: `Notes from ${site.name} on building machine learning for fintech: what worked, what didn't, and how it was checked.`,
	feed: true
});

export default function Blog() {
	const posts = getPosts();

	return (
		<section className="py-16 sm:py-24">
			<Link href="/" className="text-sm text-muted hover:text-fg">
				← home
			</Link>
			<div className="mt-8 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
				<h1 className="text-4xl font-bold tracking-[-0.04em] sm:text-5xl">Blog</h1>
				<a
					href="/rss.xml"
					className="text-xs text-muted underline-offset-4 hover:text-fg hover:underline"
				>
					RSS feed
				</a>
			</div>
			<p className="mt-4 max-w-prose font-sans leading-relaxed text-muted">
				Write-ups of things I've built: the decisions behind them, the numbers, and the parts that
				didn't work. {posts.length} {posts.length === 1 ? 'post' : 'posts'} so far.
			</p>
			<PostFilter posts={posts} />
		</section>
	);
}
