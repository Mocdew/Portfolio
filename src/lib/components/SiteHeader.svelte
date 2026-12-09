<script lang="ts">
	import { page } from '$app/state';
	import { site } from '$lib/data/site';
	import { palette } from '$lib/ui.svelte';
	import Icon from './Icon.svelte';
	import ThemeToggle from './ThemeToggle.svelte';

	// Projects and Contact are sections of the home page; the blog and CV are pages of their own.
	// `section` is the part of the site a link stands for, so "Projects" stays marked on a case study.
	const links = [
		{ href: '/#projects', label: 'Projects', section: '/projects' },
		{ href: '/blog', label: 'Blog', section: '/blog' },
		{ href: '/cv', label: 'CV', section: '/cv' },
		{ href: '/#contact', label: 'Contact' }
	];

	const path = $derived(page.url.pathname);
	function current(href: string, section?: string) {
		if (href === path) return 'page';
		if (section && path.startsWith(`${section}/`)) return 'true';
		return undefined;
	}
</script>

<!-- A floating pill that stays on screen. Phones get the name and a menu button; the menu (the
     command palette) lists every page. Links swell a little under the pointer, like a dock. -->
<header class="sticky top-3 z-40 px-3 sm:top-4 sm:px-5">
	<div
		class="nav-glass mx-auto flex h-14 max-w-3xl items-center gap-1.5 rounded-full border border-hairline pr-2 pl-5 sm:gap-2"
	>
		<a
			href="/"
			class="mr-auto min-w-0 truncate pt-1 font-sign text-[1.45rem] leading-none text-fg transition-colors hover:text-accent sm:text-[1.7rem]"
			>{site.name}</a
		>
		<nav aria-label="Site" class="hidden sm:block">
			<ul class="dock flex items-center">
				{#each links as { href, label, section } (label)}
					{@const mark = current(href, section)}
					<li>
						<a
							{href}
							aria-current={mark}
							class="relative flex h-9 items-center rounded-full px-3 text-sm font-medium transition-[color,background-color,scale] duration-300 ease-out-expo hover:bg-panel hover:text-fg {mark
								? 'text-fg'
								: 'text-muted'}"
						>
							{label}
							{#if mark}
								<span
									class="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-signal"
									aria-hidden="true"
								></span>
							{/if}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
		<ThemeToggle />
		<button
			type="button"
			onclick={() => (palette.open = true)}
			title="Quick menu (⌘K)"
			class="flex h-9 min-w-9 items-center justify-center rounded-full bg-fg px-3 text-bg transition-transform duration-300 ease-out-expo hover:scale-105 active:scale-95"
		>
			<Icon name="menu" size={16} class="sm:hidden" />
			<kbd class="hidden font-sans text-xs font-medium sm:inline">⌘K</kbd>
			<span class="sr-only">Open the quick menu</span>
		</button>
	</div>
</header>

<style>
	@media (prefers-reduced-motion: no-preference) and (hover: hover) {
		.dock li:hover a {
			scale: 1.08;
		}
		.dock li:has(+ li:hover) a,
		.dock li:hover + li a {
			scale: 1.03;
		}
	}
</style>
