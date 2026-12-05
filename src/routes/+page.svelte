<script lang="ts">
	import { resolve } from '$app/paths';
	import AsciiName from '$lib/components/AsciiName.svelte';
	import DotNav from '$lib/components/DotNav.svelte';
	import Icon from '$lib/components/Icon.svelte';
	import PostList from '$lib/components/PostList.svelte';
	import ProjectCard from '$lib/components/ProjectCard.svelte';
	import SectionHeading from '$lib/components/SectionHeading.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import StatusBadge from '$lib/components/StatusBadge.svelte';
	import { caseStudyHref, projects } from '$lib/data/projects';
	import { education, experience, site, skills } from '$lib/data/site';
	import { copy } from '$lib/ui.svelte';

	let { data } = $props();

	const sections = $derived([
		{ id: 'hero', label: 'Top' },
		{ id: 'projects', label: 'Projects' },
		{ id: 'experience', label: 'Experience' },
		{ id: 'toolkit', label: 'Toolkit' },
		...(data.latestPosts.length ? [{ id: 'writing', label: 'Writing' }] : []),
		{ id: 'contact', label: 'Contact' }
	]);

	const selectedWork = [
		{
			slug: 'can-i-borrow',
			title: 'Can I borrow.ai',
			category: 'Credit risk',
			result: 'Flagged 80% of defaults in a test set of 51,070 loans.'
		},
		{
			slug: 'recoup',
			title: 'Recoup',
			category: 'Payments',
			result: 'Recovered 31% more per failed invoice than fixed retries in simulation.'
		}
	];

	// The pitch is readable from the first frame; only the closing line types itself out (CSS only;
	// see .type in layout.css).
	const tagline = [
		'I build machine learning for fintech and ship it as software.',
		'APIs, tests and model cards, not just notebooks.'
	];
	const closer = "Don't take my word for it. Look below.";
	const msPerChar = 22;

	// Each icon link gets a 44px square to tap, however small the glyph.
	const elsewhere = [
		{ href: site.socials.github, label: 'GitHub', icon: 'github' },
		{ href: site.socials.linkedin, label: 'LinkedIn', icon: 'linkedin' },
		{ href: `mailto:${site.email}`, label: 'Email', icon: 'mail' }
	] as const;

	const featured = projects.filter((p) => p.featured);
	const rest = projects.filter((p) => !p.featured);
</script>

<Seo />
<DotNav {sections} />

<section id="hero" class="flex flex-col items-center pt-12 pb-12 text-center sm:pt-16">
	<h1 class="sr-only">{site.name}, {site.role}</h1>
	<div class="mb-6"><StatusBadge /></div>
	<AsciiName text={site.asciiName} />

	<p class="mt-6 text-xs tracking-[0.3em] text-muted uppercase">
		{site.role} <span class="text-dim">·</span> fintech
	</p>

	<div class="mt-6 space-y-1 text-sm leading-relaxed text-fg sm:text-[0.95rem]">
		{#each tagline as line (line)}
			<p>{line}</p>
		{/each}
		<p class="cursor text-muted">
			<span
				class="type"
				style:--n={closer.length}
				style:--ms="{closer.length * msPerChar}ms"
				style:--delay="400ms">{closer}</span
			>
		</p>
	</div>

	<!-- Projects, the blog and the CV are also in the site header; these are the next two steps. -->
	<div class="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm">
		<a
			href="/why-hire-me"
			class="inline-flex min-h-11 items-center gap-1.5 rounded border border-fg px-4 font-semibold text-fg transition-colors hover:bg-fg hover:text-bg"
		>
			Why hire me <span aria-hidden="true">→</span>
		</a>
		<a
			href="/cv"
			class="inline-flex min-h-11 items-center rounded border border-hairline px-4 text-muted transition-colors hover:border-muted hover:text-fg"
		>
			View CV
		</a>
	</div>

	<ul class="mt-4 flex gap-1 text-muted" aria-label="Elsewhere">
		{#each elsewhere as { href, label, icon } (label)}
			<li>
				<a
					{href}
					class="flex h-11 w-11 items-center justify-center rounded-full hover:text-fg"
					aria-label={label}
				>
					<Icon name={icon} size={18} />
				</a>
			</li>
		{/each}
	</ul>
</section>

<section aria-labelledby="start-here-heading" class="border-t border-hairline pt-6">
	<h2 id="start-here-heading" class="mb-3 text-xs tracking-[0.2em] text-dim uppercase">
		Start here
	</h2>
	<ul class="grid gap-3 sm:grid-cols-2">
		{#each selectedWork as project (project.slug)}
			<li>
				<a
					href={resolve(caseStudyHref(project))}
					class="group block h-full rounded-md border border-hairline bg-panel p-4 transition-colors hover:border-accent"
				>
					<span class="block text-xs tracking-wider text-dim uppercase">{project.category}</span>
					<span
						class="mt-1 flex items-baseline justify-between gap-2 font-semibold text-fg group-hover:text-accent"
					>
						{project.title}<span aria-hidden="true">→</span>
					</span>
					<span class="mt-1 block font-sans text-sm leading-relaxed text-muted"
						>{project.result}</span
					>
				</a>
			</li>
		{/each}
	</ul>
</section>

<section id="projects" aria-labelledby="projects-heading" class="py-12">
	<SectionHeading id="projects" index={1} title="Projects" meta={String(projects.length)} />

	<p class="max-w-prose font-sans text-sm leading-relaxed text-muted">
		Everything below is real work with code you can read. The numbers are measured on data the model
		never trained on, or in simulation where it says so.
	</p>

	{#if featured.length}
		<h3 class="mt-8 mb-4 text-xs tracking-[0.2em] text-dim uppercase">Featured</h3>
		<ol class="space-y-5">
			{#each featured as project (project.slug)}
				<li><ProjectCard {project} index={projects.indexOf(project)} featured /></li>
			{/each}
		</ol>
	{/if}

	{#if rest.length}
		<h3 class="mt-10 mb-4 text-xs tracking-[0.2em] text-dim uppercase">
			{featured.length ? 'More projects' : 'Projects'}
		</h3>
		<ol class="grid gap-4 sm:grid-cols-2">
			{#each rest as project (project.slug)}
				<li><ProjectCard {project} index={projects.indexOf(project)} /></li>
			{/each}
		</ol>
	{/if}

	<p class="mt-8 text-right text-sm">
		<a href={site.socials.github} class="inline-flex items-center gap-1 text-muted hover:text-fg">
			More on GitHub <Icon name="arrow-up-right" size={13} />
		</a>
	</p>
</section>

<section id="experience" aria-labelledby="experience-heading" class="py-12">
	<SectionHeading id="experience" index={2} title="Experience" />
	<ol class="relative space-y-8 border-l border-hairline pl-6">
		{#each experience as job (job.org)}
			<li class="relative">
				<span
					class="absolute top-1.5 -left-[1.82rem] h-2.5 w-2.5 rounded-full border-2 border-bg bg-accent"
					aria-hidden="true"
				></span>
				<div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
					<h3 class="font-semibold text-fg">
						{job.role}<span class="font-normal text-muted">, {job.org}</span>
					</h3>
					<span class="text-xs text-muted tabular-nums">{job.dates}</span>
				</div>
				<p class="mt-1 text-xs text-dim">{job.where}</p>
				<ul class="mt-3 space-y-2 font-sans text-[0.93rem] leading-relaxed text-muted">
					{#each job.highlights as point (point)}
						<li class="flex gap-2">
							<span class="text-dim" aria-hidden="true">–</span><span>{point}</span>
						</li>
					{/each}
				</ul>
				{#if job.project}
					<a
						href="#{job.project}"
						class="mt-3 inline-block text-sm text-fg underline-offset-4 hover:underline"
					>
						See the project ↑
					</a>
				{/if}
			</li>
		{/each}
		<li class="relative">
			<span
				class="absolute top-1.5 -left-[1.82rem] h-2.5 w-2.5 rounded-full border-2 border-bg bg-dim"
				aria-hidden="true"
			></span>
			<div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
				<h3 class="font-semibold text-fg">
					{education.degree}<span class="font-normal text-muted">, {education.school}</span>
				</h3>
				<span class="text-xs text-muted tabular-nums">{education.dates}</span>
			</div>
		</li>
	</ol>
</section>

<section id="toolkit" aria-labelledby="toolkit-heading" class="py-12">
	<SectionHeading id="toolkit" index={3} title="Toolkit" />
	<dl class="grid gap-x-8 gap-y-5 sm:grid-cols-[12rem_1fr]">
		{#each skills as { group, items, note } (group)}
			<dt class="text-xs tracking-wider text-dim uppercase sm:pt-1">
				{group}
				{#if note}
					<span class="mt-1 block font-sans text-xs tracking-normal text-dim normal-case"
						>{note}</span
					>
				{/if}
			</dt>
			<dd class="flex flex-wrap gap-1.5">
				{#each items as item (item)}
					<span class="rounded border border-hairline px-2 py-0.5 text-xs text-muted">{item}</span>
				{/each}
			</dd>
		{/each}
	</dl>
</section>

{#if data.latestPosts.length}
	<section id="writing" aria-labelledby="writing-heading" class="py-12">
		<SectionHeading
			id="writing"
			index={4}
			title="Writing"
			meta="{data.postCount} {data.postCount === 1 ? 'post' : 'posts'}"
		/>
		<PostList posts={data.latestPosts} />
		<p class="mt-6 text-right text-sm">
			<a href="/blog" class="text-muted hover:text-fg">All posts →</a>
		</p>
	</section>
{/if}

<section id="contact" aria-labelledby="contact-heading" class="py-12 pb-20">
	<SectionHeading id="contact" index={data.latestPosts.length ? 5 : 4} title="Contact" />
	<p class="font-sans text-fg">
		Looking for a machine learning role building reliable AI features for fintech and startup
		products.
	</p>
	<p class="mt-2 font-sans text-muted">Based in {site.location}, open to hybrid.</p>
	<div class="mt-6 flex flex-wrap gap-3 text-sm">
		<a
			href="mailto:{site.email}"
			class="inline-flex items-center gap-2 rounded border border-fg px-4 py-2 font-semibold text-fg transition-colors hover:bg-fg hover:text-bg"
		>
			<Icon name="mail" size={15} />
			{site.email}
		</a>
		<button
			type="button"
			onclick={() => copy(site.email, 'Email address')}
			class="inline-flex items-center gap-2 rounded border border-hairline px-4 py-2 text-muted hover:border-muted hover:text-fg"
		>
			<Icon name="copy" size={15} /> Copy email
		</button>
		<a
			href={site.socials.linkedin}
			class="inline-flex items-center gap-2 rounded border border-hairline px-4 py-2 text-muted hover:border-muted hover:text-fg"
		>
			<Icon name="linkedin" size={15} /> LinkedIn
		</a>
	</div>
</section>
