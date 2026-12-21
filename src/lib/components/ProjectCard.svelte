<script lang="ts">
	import { caseStudyHref, type Project } from '$lib/data/projects';
	import ScorecardWalkthrough from './case-study/ScorecardWalkthrough.svelte';
	import SentinelWalkthrough from './case-study/SentinelWalkthrough.svelte';
	import Icon from './Icon.svelte';
	import ProjectPreview from './ProjectPreview.svelte';

	// Featured projects get a framed card: hook, plain-English pitch, then the technical detail on
	// demand. The "also built" projects are one-line rows.
	let { project, featured = false }: { project: Project; featured?: boolean } = $props();
	// Featured projects with a moving preview (ProjectPreview.svelte) show it beside the text.
	const previews = ['can-i-borrow', 'recoup', 'sentinel', 'paytrace', 'lendtrial'];
	const preview = $derived(featured && previews.includes(project.slug));
	const links = $derived(
		(
			[
				['GitHub', project.links.github],
				['Live demo', project.links.demo],
				['Docs', project.links.docs]
			] as [string, string | undefined][]
		).filter((l): l is [string, string] => Boolean(l[1]))
	);
</script>

{#snippet figure(image: NonNullable<Project['image']>)}
	<figure class="overflow-hidden rounded-xl border border-hairline bg-panel">
		<!-- With a light version, each theme shows its own; the hidden one is never downloaded. -->
		{#each image.srcLight ? [[image.src, 'dark-only'], [image.srcLight, 'light-only']] : [[image.src, '']] as [src, only] (src)}
			<a href={src} target="_blank" rel="noopener" class="block {only}" aria-label="Open full size">
				<img
					{src}
					alt={image.alt}
					width={image.width}
					height={image.height}
					loading="lazy"
					decoding="async"
					class="h-auto w-full object-contain transition-transform duration-700 ease-out-expo group-hover/card:scale-[1.015] {featured
						? 'max-h-[28rem]'
						: 'max-h-72'}"
				/>
			</a>
		{/each}
	</figure>
{/snippet}

<article
	id={project.slug}
	class="group/card flex h-full flex-col {featured
		? 'rounded-2xl border border-hairline bg-panel p-5 transition-colors duration-500 hover:border-fg/20 sm:p-7'
		: 'py-5'}"
>
	{#if project.legacySlug}
		<span id={project.legacySlug} aria-hidden="true" class="block h-0"></span>
	{/if}
	{#if featured && project.image && !preview}
		<div class="mb-5">{@render figure(project.image)}</div>
	{/if}

	<div class={preview ? 'grid gap-6 md:grid-cols-[minmax(0,1fr)_17rem] md:gap-8' : ''}>
		{#if preview}
			<div class="md:order-last"><ProjectPreview slug={project.slug} /></div>
		{/if}
		<div class="min-w-0">
			<header class="flex items-baseline gap-3">
				<h3 class="font-semibold tracking-[-0.02em] text-fg {featured ? 'text-2xl' : 'text-lg'}">
					<!-- People click a project's name first, so on a case study it goes there too. -->
					{#if project.caseStudy}
						<a href={caseStudyHref(project)} class="transition-colors hover:text-accent"
							>{project.title}</a
						>
					{:else}
						{project.title}
					{/if}
				</h3>
				{#if project.private}
					<span class="rounded-full border border-hairline px-2 text-xs text-muted">private</span>
				{/if}
				{#if featured}
					<span class="ml-auto text-xs whitespace-nowrap text-dim">{project.language}</span>
				{/if}
			</header>

			{#if featured}
				<!-- Plain words first: the hook and the result. The technical detail waits behind "How it works". -->
				<p class="mt-3 text-lg leading-snug font-medium text-fg">{project.hook}</p>
				<p class="mt-3 max-w-[60ch] text-[0.97rem] leading-relaxed text-muted">{project.pitch}</p>

				<details class="group/details mt-5">
					<!-- The padding makes a 40px-tall target; the matching negative margin keeps the layout. -->
					<summary
						class="-my-3 inline-flex cursor-pointer list-none items-center gap-1.5 py-3 text-sm font-medium text-muted select-none hover:text-fg [&::-webkit-details-marker]:hidden"
					>
						<span
							class="inline-flex transition-transform duration-300 ease-out-expo group-open/details:rotate-90"
							aria-hidden="true"><Icon name="arrow-right" size={13} /></span
						>
						How it works
					</summary>
					<p class="mt-3 text-[0.93rem] leading-relaxed text-muted">{project.description}</p>
					{#if project.metrics.length}
						<ul class="mt-4 flex flex-wrap gap-2" aria-label="Results">
							{#each project.metrics as metric (metric)}
								<li
									class="rounded-full bg-bg px-2.5 py-1 text-xs leading-tight font-medium text-fg tabular-nums"
								>
									{metric}
								</li>
							{/each}
						</ul>
					{/if}
					<ul class="mt-4 flex flex-wrap gap-1.5" aria-label="Tech">
						{#each project.tags as tag (tag)}
							<li class="rounded-full border border-hairline px-2.5 py-0.5 text-xs text-muted">
								{tag}
							</li>
						{/each}
					</ul>
					{#if project.image && preview}
						<div class="mt-4">{@render figure(project.image)}</div>
					{/if}
				</details>
			{:else}
				<p class="mt-1.5 max-w-[60ch] text-[0.95rem] leading-relaxed text-muted">{project.pitch}</p>
			{/if}
		</div>
	</div>

	{#if project.specimen}
		<details class="group/specimen mt-4">
			<summary
				class="-my-2 inline-flex cursor-pointer list-none items-center gap-1.5 py-2 text-sm font-medium text-fg select-none hover:text-accent [&::-webkit-details-marker]:hidden"
			>
				<span
					class="inline-flex transition-transform duration-300 ease-out-expo group-open/specimen:rotate-90"
					aria-hidden="true"><Icon name="arrow-right" size={13} /></span
				>
				Try interactive UI
			</summary>
			<div class="mt-3">
				{#if project.specimen === 'sentinel'}
					<SentinelWalkthrough />
				{:else if project.specimen === 'credipulse'}
					<ScorecardWalkthrough />
				{/if}
			</div>
		</details>
	{/if}

	{#if links.length || project.caseStudy}
		<div
			class="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm {featured
				? 'mt-auto justify-end pt-5'
				: 'mt-3'}"
		>
			{#if project.caseStudy}
				<a
					href={caseStudyHref(project)}
					class="group/cs -my-2 inline-flex items-center gap-1.5 py-2 font-semibold text-fg transition-colors hover:text-accent {featured
						? 'mr-auto'
						: ''}"
				>
					{featured ? 'Read the case study' : 'Case study'}
					<Icon
						name="arrow-right"
						size={14}
						class="transition-transform duration-300 ease-out-expo group-hover/cs:translate-x-1"
					/>
				</a>
			{/if}
			{#each links as [label, href] (label)}
				<a
					{href}
					target="_blank"
					rel="noopener noreferrer"
					class="-my-2 inline-flex items-center gap-1 py-2 text-fg transition-colors hover:text-accent"
				>
					{label}<Icon name="arrow-up-right" size={13} />
					<span class="sr-only">(opens in a new tab)</span>
				</a>
			{/each}
		</div>
	{/if}
</article>
