<script lang="ts">
	import './layout.css';
	import { onNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import Icon from '$lib/components/Icon.svelte';
	import favicon from '$lib/assets/favicon.svg';
	import CommandPalette from '$lib/components/CommandPalette.svelte';
	import SiteHeader from '$lib/components/SiteHeader.svelte';
	import Toast from '$lib/components/Toast.svelte';
	import { site } from '$lib/data/site';
	import { palette } from '$lib/ui.svelte';

	let { children } = $props();
	const isCv = $derived(page.route.id === '/cv');

	// Page changes cross-fade through the View Transitions API where the browser has it (styles
	// in layout.css). Hash jumps within a page are left alone.
	onNavigate((navigation) => {
		if (
			!document.startViewTransition ||
			navigation.from?.url.pathname === navigation.to?.url.pathname
		)
			return;
		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});

	const elsewhere = [
		{ href: site.socials.github, label: 'GitHub', icon: 'github' },
		{ href: site.socials.linkedin, label: 'LinkedIn', icon: 'linkedin' },
		{ href: `mailto:${site.email}`, label: 'Email', icon: 'mail' }
	] as const;
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<meta name="theme-color" content="#ffffff" />
</svelte:head>

<a
	href="#main"
	class="sr-only z-50 rounded bg-fg px-3 py-2 text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
>
	Skip to content
</a>

<div class="relative flex min-h-screen flex-col overflow-x-clip">
	<SiteHeader />

	<main
		id="main"
		aria-label="Portfolio content"
		class="mx-auto w-full flex-1 [view-transition-name:main] {isCv
			? 'max-w-[85rem]'
			: 'max-w-3xl px-5 sm:px-8'}"
	>
		{@render children()}
	</main>

	<footer
		class="mx-auto flex w-full max-w-3xl flex-col items-center gap-4 px-5 pt-10 pb-12 text-sm"
	>
		<p class="text-dim">
			© {new Date().getFullYear()} <span class="text-fg">{site.name}</span>
			<span aria-hidden="true">·</span> Lagos
		</p>
		<ul class="flex gap-1 text-muted" aria-label="Elsewhere">
			{#each elsewhere as { href, label, icon } (label)}
				<li>
					<a
						{href}
						class="flex h-11 w-11 items-center justify-center rounded-full transition-[color,background-color,translate] duration-300 ease-out-expo hover:-translate-y-0.5 hover:bg-panel hover:text-fg"
						aria-label={label}
					>
						<Icon name={icon} size={18} />
					</a>
				</li>
			{/each}
		</ul>
		<button
			type="button"
			onclick={() => (palette.open = true)}
			class="inline-flex items-center gap-1.5 text-xs text-dim hover:text-fg"
		>
			<span class="sm:hidden">Quick menu →</span>
			<span class="hidden sm:inline"
				>Press <kbd class="rounded border border-hairline px-1 font-sans text-muted">⌘K</kbd> to jump
				anywhere</span
			>
		</button>
	</footer>
</div>

<CommandPalette />
<Toast />
