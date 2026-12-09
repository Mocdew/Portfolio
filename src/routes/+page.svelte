<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { flip } from 'svelte/animate';
	import { fade } from 'svelte/transition';
	import CountUp from '$lib/components/CountUp.svelte';
	import DotField from '$lib/components/DotField.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import PostList from '$lib/components/PostList.svelte';
	import ProjectCard from '$lib/components/ProjectCard.svelte';
	import SectionHeading from '$lib/components/SectionHeading.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import Signature from '$lib/components/Signature.svelte';
	import StatusBadge from '$lib/components/StatusBadge.svelte';
	import {
		caseStudyHref,
		categories,
		homeProjects as projects,
		type Category
	} from '$lib/data/projects';
	import { education, experience, site, skills } from '$lib/data/site';
	import { prefersReducedMotion, reveal } from '$lib/motion/reveal';
	import { copy } from '$lib/ui.svelte';

	let { data } = $props();

	// The proof, in plain sentences. Each number counts up once and links to its write-up; the
	// "ticket" says how the number was measured.
	const proof = [
		{
			slug: 'can-i-borrow',
			href: resolve(caseStudyHref({ slug: 'can-i-borrow' })),
			title: 'Can I borrow.ai',
			value: 80,
			suffix: '%',
			after: 'of loans that went on to default were flagged, on 51,070 loans it never saw.',
			ticket: 'held-out test set'
		},
		{
			slug: 'recoup',
			href: resolve(caseStudyHref({ slug: 'recoup' })),
			title: 'Recoup',
			value: 31,
			prefix: '+',
			suffix: '%',
			after: 'more money recovered per failed payment than the standard retry rule.',
			ticket: 'Notzero · simulation'
		},
		{
			slug: 'sentinel',
			href: '#sentinel',
			title: 'Sentinel',
			value: 94,
			suffix: '%',
			after: 'of planted suspicious activity caught, up from 38% with rules alone.',
			ticket: 'synthetic bank'
		}
	] as const;

	// Filter chips work like swatches: hovering one previews which projects it covers, clicking
	// one keeps only those.
	let filter = $state<Category | null>(null);
	let preview = $state<Category | null>(null);
	const counts = $derived(
		Object.fromEntries(categories.map((c) => [c, projects.filter((p) => p.category === c).length]))
	);
	const chips = $derived(categories.filter((c) => counts[c] > 0));
	const shown = $derived(filter ? projects.filter((p) => p.category === filter) : projects);
	const featured = $derived(shown.filter((p) => p.featured));
	const rest = $derived(shown.filter((p) => !p.featured));
	const dimmed = (category: Category) => preview !== null && preview !== category;

	// A jump to a project (from the command palette, an old link or the experience timeline) must
	// never land on a card the filter is hiding.
	afterNavigate(() => {
		const id = page.url.hash.slice(1);
		if (!id || !filter) return;
		const target = projects.find((p) => p.slug === id || p.legacySlug === id);
		if (target && target.category !== filter) filter = null;
	});

	const motion = (ms: number) => (prefersReducedMotion() ? 0 : ms);

	// Where to find me, right under the intro so nobody has to scroll for it.
	const findMe = [
		{ href: site.socials.linkedin, label: 'LinkedIn', icon: 'linkedin', external: true },
		{ href: site.socials.github, label: 'GitHub', icon: 'github', external: true },
		{ href: `mailto:${site.email}`, label: site.email, icon: 'mail', external: false }
	] as const;
</script>

<Seo />

<section id="hero" class="relative pt-14 pb-16 sm:pt-20 sm:pb-20">
	<div class="pointer-events-none absolute -inset-x-24 -top-24 bottom-0 -z-10 hidden sm:block">
		<DotField />
	</div>

	<h1 class="sr-only">{site.name}, {site.role}</h1>
	<Signature name={site.name} />

	<p
		class="mt-8 max-w-[34rem] text-[1.6rem] leading-[1.2] font-semibold tracking-[-0.03em] text-balance text-fg sm:text-[2rem]"
	>
		I build credit and payments models that fintechs can actually ship.
	</p>
	<p class="mt-5 max-w-[38rem] text-[1.0625rem] leading-relaxed text-muted">
		I'm Olumide, a machine learning engineer in Lagos. I build models that decide who gets a loan,
		when to retry a failed payment, and which transactions look like fraud. Then I ship them.
	</p>

	<div class="mt-9 flex flex-wrap items-center gap-3 text-sm">
		<a
			href="mailto:{site.email}"
			class="group inline-flex min-h-11 items-center gap-2 rounded-full bg-fg px-5 font-semibold text-bg shadow-[0_6px_20px_rgb(0_0_0/0.12)] transition-[translate,box-shadow] duration-300 ease-out-expo hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgb(0_0_0/0.18)]"
		>
			<span class="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true"></span>
			Email me
			<Icon
				name="arrow-right"
				size={15}
				class="transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5"
			/>
		</a>
		<a
			href="#projects"
			class="inline-flex min-h-11 items-center rounded-full border border-hairline px-5 font-medium text-fg transition-colors hover:border-fg/30 hover:bg-panel"
		>
			See my work
		</a>
		<a
			href={site.resume ?? '/cv'}
			download={site.resume ? '' : undefined}
			class="inline-flex min-h-11 items-center gap-2 rounded-full border border-hairline px-5 font-medium text-fg transition-colors hover:border-fg/30 hover:bg-panel"
		>
			<Icon name="file" size={15} /> Download CV
		</a>
		<span class="w-full sm:ml-1 sm:w-auto"><StatusBadge /></span>
	</div>

	<ul class="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm" aria-label="Find me online">
		{#each findMe as { href, label, icon, external } (label)}
			<li>
				<a
					{href}
					target={external ? '_blank' : undefined}
					rel={external ? 'noopener noreferrer' : undefined}
					class="group inline-flex min-h-11 items-center gap-2 font-medium text-muted transition-colors hover:text-fg"
				>
					<span
						class="flex h-8 w-8 items-center justify-center rounded-full border border-hairline transition-[background-color,border-color,translate] duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:border-fg/30 group-hover:bg-panel"
						><Icon name={icon} size={15} /></span
					>
					<span class="break-all">{label}</span>
					{#if external}<span class="sr-only">(opens in a new tab)</span>{/if}
				</a>
			</li>
		{/each}
	</ul>
</section>

<section aria-labelledby="start-here-heading" class="pb-6">
	<h2 id="start-here-heading" class="mb-2 text-sm font-medium text-dim">Start here</h2>
	<ul class="border-t border-hairline">
		{#each proof as item, i (item.slug)}
			<li class="border-b border-hairline" use:reveal={i * 70}>
				<a href={item.href} class="group flex items-center gap-6 py-6 transition-colors">
					<span class="min-w-0 flex-1">
						<span
							class="block text-[1.35rem] leading-[1.25] font-medium tracking-[-0.02em] text-balance text-fg sm:text-[1.65rem]"
						>
							<strong
								class="text-[1.55em] leading-none font-bold tracking-[-0.045em] transition-colors duration-300 group-hover:text-accent"
								><CountUp
									value={item.value}
									prefix={'prefix' in item ? item.prefix : ''}
									suffix={item.suffix}
									delay={i === 0 ? 900 : 0}
								/></strong
							>
							{item.after}
						</span>
						<span class="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
							<span class="font-semibold text-fg">{item.title}</span>
							<span class="text-dim">{item.ticket}</span>
						</span>
					</span>
					<Icon
						name="arrow-right"
						size={20}
						class="shrink-0 text-dim transition-[color,translate] duration-300 ease-out-expo group-hover:translate-x-1 group-hover:text-accent"
					/>
				</a>
			</li>
		{/each}
	</ul>
</section>

<section id="projects" aria-labelledby="projects-heading" class="py-16">
	<SectionHeading id="projects" title="Selected work" meta={String(projects.length)} />

	<p class="max-w-prose leading-relaxed text-muted" use:reveal>
		Real work, with code you can read. Every number is measured on data the model never saw, or in
		simulation where it says so.
	</p>

	<div
		class="mt-8 flex flex-wrap gap-2 text-sm"
		role="group"
		aria-label="Filter projects by area"
		onpointerleave={() => (preview = null)}
	>
		{#each [null, ...chips] as option (option)}
			{@const on = filter === option}
			<button
				type="button"
				aria-pressed={on}
				onclick={() => (filter = option)}
				onpointerenter={() => (preview = option)}
				onfocus={() => (preview = option)}
				onblur={() => (preview = null)}
				class="inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 font-medium transition-[color,background-color,border-color,scale] duration-300 ease-out-expo active:scale-95 {on
					? 'border-accent bg-accent text-bg'
					: 'border-hairline text-muted hover:border-fg/30 hover:text-fg'}"
			>
				{option ?? 'All'}
				<span class="font-mono text-xs {on ? 'text-bg' : 'text-dim'}"
					>{option ? counts[option] : projects.length}</span
				>
			</button>
		{/each}
	</div>
	<p class="sr-only" aria-live="polite">
		{filter ? `Showing ${shown.length} ${filter} projects` : ''}
	</p>

	{#if featured.length}
		<h3 class="sr-only">Featured</h3>
		<ol class="mt-8 space-y-5">
			{#each featured as project (project.slug)}
				<li
					animate:flip={{ duration: motion(500) }}
					in:fade={{ duration: motion(300) }}
					class="transition-opacity duration-300 {dimmed(project.category) ? 'opacity-30' : ''}"
				>
					<ProjectCard {project} featured />
				</li>
			{/each}
		</ol>
	{/if}

	{#if rest.length}
		<h3 class="mt-12 mb-4 text-sm font-medium text-dim">Also built</h3>
		<ol class="border-t border-hairline">
			{#each rest as project (project.slug)}
				<li
					animate:flip={{ duration: motion(500) }}
					in:fade={{ duration: motion(300) }}
					class="border-b border-hairline transition-opacity duration-300 {dimmed(project.category)
						? 'opacity-30'
						: ''}"
				>
					<ProjectCard {project} />
				</li>
			{/each}
		</ol>
	{/if}

	<p class="mt-8 text-right text-sm">
		<a
			href={site.socials.github}
			class="inline-flex items-center gap-1 text-muted transition-colors hover:text-accent"
		>
			Everything else is on GitHub <Icon name="arrow-up-right" size={13} />
		</a>
	</p>
</section>

<section id="experience" aria-labelledby="experience-heading" class="py-16">
	<SectionHeading id="experience" title="Experience" />
	<ol class="relative space-y-10 border-l border-hairline pl-7">
		{#each experience as job (job.org)}
			<li class="relative" use:reveal>
				<span
					class="absolute top-1.5 -left-[2.07rem] flex h-3 w-3 items-center justify-center"
					aria-hidden="true"
				>
					<span class="relative h-2.5 w-2.5 rounded-full border-2 border-bg bg-signal"></span>
				</span>
				<div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
					<h3 class="text-lg font-semibold tracking-tight text-fg">
						{job.role}<span class="font-normal text-muted">, {job.org}</span>
					</h3>
					<span class="font-mono text-xs text-muted tabular-nums">{job.dates}</span>
				</div>
				<p class="mt-1 text-sm text-dim">{job.where}</p>
				<ul class="mt-4 space-y-2.5 text-[0.95rem] leading-relaxed text-muted">
					{#each job.brief ?? job.highlights as point (point)}
						<li class="flex gap-3">
							<span class="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-dim" aria-hidden="true"
							></span><span>{point}</span>
						</li>
					{/each}
				</ul>
				{#if job.project}
					<a href="#{job.project}" class="link mt-4 inline-flex items-center gap-1 text-sm"
						>See the project <Icon name="arrow-up-right" size={13} class="-rotate-45" /></a
					>
				{/if}
			</li>
		{/each}
		<li class="relative" use:reveal>
			<span
				class="absolute top-1.5 -left-[2.07rem] h-2.5 w-2.5 translate-x-[0.0625rem] rounded-full border-2 border-bg bg-dim"
				aria-hidden="true"
			></span>
			<div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
				<h3 class="text-lg font-semibold tracking-tight text-fg">
					{education.degree}<span class="font-normal text-muted">, {education.school}</span>
				</h3>
				<span class="font-mono text-xs text-muted tabular-nums">{education.dates}</span>
			</div>
		</li>
	</ol>
	<p class="mt-10 text-sm" use:reveal>
		<a href={resolve('/why-hire-me')} class="link inline-flex items-center gap-1"
			>How I work <Icon name="arrow-right" size={14} /></a
		>
	</p>
</section>

<section id="toolkit" aria-labelledby="toolkit-heading" class="py-16">
	<SectionHeading id="toolkit" title="Toolkit" />
	<dl class="divide-y divide-hairline border-y border-hairline">
		{#each skills as { group, items, note }, i (group)}
			<div class="grid gap-x-8 gap-y-3 py-5 sm:grid-cols-[13rem_1fr]" use:reveal={i * 50}>
				<dt>
					<span class="font-semibold text-fg">{group}</span>
					{#if note}
						<span class="mt-0.5 block text-sm text-dim">{note}</span>
					{/if}
				</dt>
				<dd class="flex flex-wrap content-start gap-1.5">
					{#each items as item (item)}
						<span
							class="rounded-full border border-hairline bg-panel px-2.5 py-1 text-xs text-muted transition-colors hover:border-accent/40 hover:text-fg"
							>{item}</span
						>
					{/each}
				</dd>
			</div>
		{/each}
	</dl>
</section>

{#if data.latestPosts.length}
	<section id="writing" aria-labelledby="writing-heading" class="py-16">
		<SectionHeading
			id="writing"
			title="Writing"
			meta="{data.postCount} {data.postCount === 1 ? 'post' : 'posts'}"
		/>
		<div use:reveal><PostList posts={data.latestPosts} /></div>
		<p class="mt-6 text-right text-sm">
			<a
				href="/blog"
				class="inline-flex items-center gap-1 text-muted transition-colors hover:text-accent"
				>All posts <Icon name="arrow-right" size={14} /></a
			>
		</p>
	</section>
{/if}

<section id="contact" aria-labelledby="contact-heading" class="py-16 pb-24">
	<SectionHeading id="contact" title="Contact" />
	<div use:reveal>
		<p
			class="max-w-[34rem] text-[1.6rem] leading-[1.2] font-semibold tracking-[-0.03em] text-balance text-fg sm:text-[2rem]"
		>
			Let's build something that pays for itself.
		</p>
		<p class="mt-4 max-w-[36rem] text-lg leading-relaxed text-muted">
			Hiring for a machine learning role, or need a credit, payments or fraud model built? Email me.
			I'm in {site.location} and open to hybrid work.
		</p>

		<a
			href="mailto:{site.email}"
			class="group mt-10 block w-fit max-w-full text-[clamp(1.35rem,5.2vw,2.6rem)] leading-tight font-bold tracking-[-0.035em] break-all text-fg"
		>
			<span
				class="bg-[linear-gradient(var(--color-signal),var(--color-signal))] bg-[length:0%_3px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 ease-out-expo group-hover:bg-[length:100%_3px]"
				>{site.email}</span
			>
		</a>

		<div class="mt-8 flex flex-wrap gap-3 text-sm">
			<button
				type="button"
				onclick={() => copy(site.email, 'Email address')}
				class="inline-flex min-h-11 items-center gap-2 rounded-full bg-fg px-5 font-semibold text-bg transition-transform duration-300 ease-out-expo hover:-translate-y-0.5"
			>
				<Icon name="copy" size={15} /> Copy email
			</button>
			<a
				href={site.socials.linkedin}
				class="inline-flex min-h-11 items-center gap-2 rounded-full border border-hairline px-5 font-medium text-muted transition-colors hover:border-fg/30 hover:text-fg"
			>
				<Icon name="linkedin" size={15} /> LinkedIn
			</a>
			<a
				href={site.socials.github}
				class="inline-flex min-h-11 items-center gap-2 rounded-full border border-hairline px-5 font-medium text-muted transition-colors hover:border-fg/30 hover:text-fg"
			>
				<Icon name="github" size={15} /> GitHub
			</a>
		</div>
	</div>
</section>
