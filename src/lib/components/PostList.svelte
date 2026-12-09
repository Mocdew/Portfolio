<script lang="ts">
	import { resolve } from '$app/paths';
	import { formatDate, type Post } from '$lib/blog';

	let { posts, headingLevel = 3 }: { posts: Post[]; headingLevel?: 2 | 3 } = $props();
</script>

<ol class="divide-y divide-hairline border-y border-hairline">
	{#each posts as post (post.slug)}
		<li>
			<article
				class="group relative py-6 transition-transform duration-500 ease-out-expo hover:translate-x-1"
			>
				<p class="flex flex-wrap items-center gap-x-2 font-mono text-xs text-dim tabular-nums">
					<time datetime={post.date}>{formatDate(post.date)}</time>
					<span aria-hidden="true">·</span>
					<span>{post.minutes} min read</span>
					{#if post.draft}
						<span class="rounded-full border border-accent/40 px-2 text-accent">draft</span>
					{/if}
				</p>
				<svelte:element
					this={`h${headingLevel}`}
					class="mt-1.5 text-lg font-semibold tracking-[-0.02em] text-fg transition-colors group-hover:text-accent"
				>
					<!-- The link covers the whole row, so the full card is clickable. -->
					<a
						href={resolve('/blog/[slug]', { slug: post.slug })}
						class="after:absolute after:inset-0"
					>
						{post.title}
					</a>
				</svelte:element>
				<p class="mt-1.5 max-w-prose text-[0.95rem] leading-relaxed text-muted">
					{post.description}
				</p>
				<ul class="mt-3 flex flex-wrap gap-1.5" aria-label="Tags">
					{#each post.tags as tag (tag)}
						<li class="rounded-full bg-panel px-2.5 py-0.5 text-xs text-muted">
							{tag}
						</li>
					{/each}
				</ul>
			</article>
		</li>
	{/each}
</ol>
