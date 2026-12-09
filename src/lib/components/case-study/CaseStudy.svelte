<script lang="ts">
	import type { Snippet } from 'svelte';
	import Icon from '$lib/components/Icon.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { caseStudyHref, projects } from '$lib/data/projects';
	import { site } from '$lib/data/site';

	let {
		slug,
		summary,
		children
	}: {
		slug: string;
		/** Two or three plain-English sentences: what it is and why it matters. */
		summary: string;
		children: Snippet;
	} = $props();

	const project = $derived(projects.find((p) => p.slug === slug)!);
	const others = $derived(projects.filter((p) => p.caseStudy && p.slug !== slug));
	const links = $derived(
		(
			[
				['GitHub', project.links.github],
				['Live demo', project.links.demo]
			] as [string, string | undefined][]
		).filter((l): l is [string, string] => Boolean(l[1]))
	);
</script>

<Seo title="{project.title} case study" description="{project.hook} {summary}" />

<article class="py-16 sm:py-20">
	<p class="text-sm text-muted">
		<a href="/#{project.slug}" class="transition-colors hover:text-fg">← All projects</a>
		<span class="text-dim" aria-hidden="true">/</span>
		<span class="text-dim">{project.category} case study</span>
	</p>

	<h1 class="mt-10 text-4xl font-bold tracking-[-0.04em] text-balance text-fg sm:text-5xl">
		{project.title}
	</h1>
	<p class="mt-4 text-xl leading-snug font-medium text-fg">{project.hook}</p>
	<p class="mt-3 max-w-prose font-sans leading-relaxed text-muted">{summary}</p>

	<ul class="mt-6 flex flex-wrap gap-2" aria-label="Results">
		{#each project.metrics as metric (metric)}
			<li class="rounded-full bg-panel px-2.5 py-1 text-xs font-medium text-fg tabular-nums">
				{metric}
			</li>
		{/each}
	</ul>

	<div class="mt-6 flex flex-wrap gap-3 text-sm">
		{#each links as [label, href] (label)}
			<a
				{href}
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-hairline px-4 text-fg transition-colors hover:border-fg/30 hover:bg-panel"
			>
				{label}<Icon name="arrow-up-right" size={13} />
				<span class="sr-only">(opens in a new tab)</span>
			</a>
		{/each}
	</div>

	<div class="case-study mt-14 space-y-14">
		{@render children()}
	</div>

	<footer class="mt-16 border-t border-hairline pt-8">
		{#if others.length}
			<h2 class="text-lg font-semibold tracking-tight text-fg">
				{others.length > 1 ? 'More case studies' : 'Next case study'}
			</h2>
			<ul class="mt-3 space-y-2">
				{#each others as other (other.slug)}
					<li>
						<a href={caseStudyHref(other)} class="group inline-flex items-baseline gap-2">
							<span class="font-semibold text-fg transition-colors group-hover:text-accent"
								>{other.title}</span
							>
							<span class="font-sans text-sm text-muted">{other.hook}</span>
						</a>
					</li>
				{/each}
			</ul>
		{/if}
		<div class="mt-8 flex flex-wrap gap-3 text-sm">
			<a
				href="mailto:{site.email}"
				class="inline-flex min-h-11 items-center gap-2 rounded-full bg-fg px-5 font-semibold text-bg transition-transform duration-300 ease-out-expo hover:-translate-y-0.5"
			>
				<Icon name="mail" size={15} /> Talk to me about this
			</a>
			<a
				href="/why-hire-me"
				class="inline-flex min-h-11 items-center rounded-full border border-hairline px-5 font-medium text-muted transition-colors hover:border-fg/30 hover:text-fg"
			>
				Why hire me
			</a>
		</div>
	</footer>
</article>
