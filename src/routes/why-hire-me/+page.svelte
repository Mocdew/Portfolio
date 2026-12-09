<script lang="ts">
	import { reveal } from '$lib/motion/reveal';
	import { resolve } from '$app/paths';
	import Icon from '$lib/components/Icon.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { education, experience, site } from '$lib/data/site';

	const reasons = [
		{
			title: 'I ship software, not notebooks.',
			body: 'My models come with an API, tests and a model card, so someone else can run them on Monday. Can I borrow.ai has 93 tests; Sentinel has 227.',
			proof: '/projects/can-i-borrow',
			linkText: 'Read the Can I borrow.ai case study'
		},
		{
			title: 'I measure money, not accuracy.',
			body: 'Recoup is judged by dollars recovered. CrediPulse sets its approval cut-offs by what a bad loan would cost, for each loan size.',
			proof: '/projects/recoup',
			linkText: 'Read the Recoup case study'
		},
		{
			title: 'I tell you when the simple thing wins.',
			body: 'In the DSN hackathon a simple store-ratio model beat three tuned boosting models, so that’s what I shipped. In the inflation project, SARIMA did worse than a naive forecast, and I said so.',
			proof: '/projects/dsn-hackathon',
			linkText: 'Read the DSN Hackathon case study'
		},
		{
			title: 'I keep lending fair.',
			body: 'Protected attributes such as race and sex never reach my credit models, and in Can I borrow.ai a test enforces it. Every training run checks for unfair outcomes.',
			proof: '/#credipulse',
			linkText: 'See the CrediPulse project'
		}
	] as const;
</script>

<Seo
	title="Why hire me"
	description="How {site.name} works: shipped software, results measured in money, honest about what didn’t work, and fair lending."
/>

<article class="py-16 sm:py-24">
	<a href="/" class="text-sm text-muted hover:text-fg">← back</a>

	<h1 class="mt-8 text-4xl font-bold tracking-[-0.04em] sm:text-5xl">Why hire me</h1>
	<p class="mt-4 max-w-prose font-sans leading-relaxed text-muted">
		Computer Science graduate and former ML intern at Notzero. Strongest in credit, payments and
		forecasting models, and in explaining them. Now learning more deep learning and LLM work. Here
		is what you get:
	</p>

	<ol class="mt-10 divide-y divide-hairline border-y border-hairline">
		{#each reasons as reason, i (reason.title)}
			<li class="py-7" use:reveal={i * 60}>
				<div>
					<h2 class="text-xl font-semibold tracking-[-0.02em] text-fg">{reason.title}</h2>
					<p class="mt-2 max-w-prose font-sans leading-relaxed text-muted">{reason.body}</p>
					<a
						href={resolve(reason.proof)}
						class="link mt-3 inline-flex items-center gap-1 text-sm font-medium"
					>
						{reason.linkText}
						<Icon name="arrow-right" size={14} />
					</a>
				</div>
			</li>
		{/each}
	</ol>

	<div class="mt-12">
		<h2 class="text-lg font-semibold tracking-tight text-fg">Background</h2>
		<ul class="mt-3 space-y-2 font-sans">
			{#each experience as job (job.org)}
				<li class="flex flex-wrap justify-between gap-x-4">
					<span class="text-fg">{job.role}, {job.org}, {job.where}</span>
					<span class="text-sm text-muted">{job.dates}</span>
				</li>
			{/each}
			<li class="flex flex-wrap justify-between gap-x-4">
				<span class="text-fg">{education.degree}, {education.school}</span>
				<span class="text-sm text-muted">{education.dates}</span>
			</li>
		</ul>
	</div>

	<div class="mt-10 flex flex-wrap gap-3 text-sm">
		<a
			href="mailto:{site.email}"
			class="inline-flex items-center gap-2 rounded-lg border border-fg px-4 py-2 font-semibold transition-colors hover:bg-fg hover:text-bg"
		>
			<Icon name="mail" size={15} /> Get in touch
		</a>
		<a
			href="/cv"
			class="inline-flex items-center gap-2 rounded-lg border border-hairline px-4 py-2 text-muted hover:text-fg"
		>
			<Icon name="file" size={15} /> View CV
		</a>
	</div>
</article>
