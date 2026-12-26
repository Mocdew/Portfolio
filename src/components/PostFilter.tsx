'use client';

import { useState } from 'react';
import type { Post } from '@/lib/blog';
import { PostList } from './PostList';

/** The post list, with chips that narrow it to one tag. */
export function PostFilter({ posts }: { posts: Post[] }) {
	const [tag, setTag] = useState<string | null>(null);
	const shown = tag ? posts.filter((p) => p.tags.includes(tag)) : posts;
	// Tags ordered by how many posts use them, then alphabetically.
	const all = posts.flatMap((p) => p.tags);
	const count = (t: string) => all.filter((x) => x === t).length;
	const tags = [...new Set(all)].sort((a, b) => count(b) - count(a) || a.localeCompare(b));

	return (
		<>
			{tags.length > 1 && (
				<div
					className="mt-8 flex flex-wrap gap-2 text-xs"
					role="group"
					aria-label="Filter posts by tag"
				>
					{[null, ...tags].map((option) => (
						<button
							key={option ?? 'All'}
							type="button"
							aria-pressed={tag === option}
							onClick={() => setTag(option)}
							className={`rounded-full border px-3 py-1 transition-colors ${tag === option ? 'border-fg bg-fg text-bg' : 'border-hairline text-muted hover:border-muted hover:text-fg'}`}
						>
							{option ?? 'All'}
						</button>
					))}
				</div>
			)}
			<div className="mt-8">
				{shown.length > 0 ? (
					<PostList posts={shown} headingLevel={2} />
				) : (
					<p className="text-sm text-muted">Nothing here yet. Check back soon.</p>
				)}
			</div>
		</>
	);
}
