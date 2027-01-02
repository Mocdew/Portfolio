import { PostFilter } from '@/components/PostFilter';
import { site } from '@/lib/data/site';
import { pageMetadata } from '@/lib/metadata';
import { getPosts } from '@/lib/posts';

export const metadata = pageMetadata({
	path: '/blog',
	title: 'Writing',
	description: `Notes from ${site.name} on building machine learning for fintech: what worked, what didn't, and how it was checked.`,
	feed: true
});

export default function Blog() {
	return (
		<>
			<h1 className="title">Writing</h1>
			<p className="mt-4 mb-8 leading-[24.3px] text-dim">
				Write-ups of things I've built: the decisions behind them, the numbers, and the parts that
				didn't work. Follow along with the{' '}
				<a href="/rss.xml" className="link">
					RSS feed
				</a>
				.
			</p>
			<PostFilter posts={getPosts()} />
		</>
	);
}
