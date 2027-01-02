'use client';

import Link from 'next/link';
import { useState } from 'react';
import { formatDate, type Post } from '@/lib/blog';
import { Chips } from './Chips';

/** The post list, with chips that narrow it to one tag. */
export function PostFilter({ posts }: { posts: Post[] }) {
	const [tag, setTag] = useState<string | null>(null);
	const shown = tag ? posts.filter((p) => p.tags.includes(tag)) : posts;
	// Tags ordered by how many posts use them, then alphabetically.
	const all = posts.flatMap((p) => p.tags);
	const tags = [...new Set(all)]
		.map((name): [string, number] => [name, all.filter((x) => x === name).length])
		.sort(([a, m], [b, n]) => n - m || a.localeCompare(b));

	return (
		<>
			<Chips
				label="Filter posts by tag"
				options={tags}
				value={tag}
				onChange={setTag}
				total={posts.length}
			/>
			<ol className="mt-3">
				{shown.map((post) => (
					<li key={post.slug}>
						<article className="group relative border-b border-hairline py-8">
							<p className="text-[14.08px] text-dim tabular-nums">
								<time dateTime={post.date}>{formatDate(post.date)}</time>, {post.minutes} min read
								{post.draft && ', draft'}
							</p>
							<h2 className="mt-3 text-[21.6px] leading-7 font-semibold text-balance text-fg">
								{/* The link covers the whole entry. */}
								<Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0">
									{post.title}
								</Link>
							</h2>
							<p className="mt-3 leading-[24.3px] text-dim">{post.description}</p>
							<p
								className="mt-2.5 w-fit border-b border-hairline text-[15.2px] font-medium text-fg transition-colors group-hover:border-fg"
								aria-hidden="true"
							>
								Read more
							</p>
						</article>
					</li>
				))}
			</ol>
		</>
	);
}
