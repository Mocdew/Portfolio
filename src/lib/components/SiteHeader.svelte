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

<!-- Phones get the name and a menu button; the menu (the command palette) lists every page. -->
<header class="nav-glass sticky top-0 z-40 border-b border-hairline">
	<div class="flex h-14 items-center gap-2 px-4 sm:gap-3 sm:px-8">
		<a href="/" class="mr-auto min-w-0 truncate py-2 text-sm font-semibold text-fg">{site.name}</a>
		<nav aria-label="Site" class="hidden sm:block">
			<ul class="flex items-center">
				{#each links as { href, label, section } (label)}
					{@const mark = current(href, section)}
					<li>
						<a
							{href}
							aria-current={mark}
							class="flex h-9 items-center rounded px-2.5 text-sm underline-offset-[6px] transition-colors hover:text-fg {mark
								? 'text-fg underline'
								: 'text-muted'}">{label}</a
						>
					</li>
				{/each}
			</ul>
		</nav>
		<ThemeToggle />
		<button
			type="button"
			onclick={() => (palette.open = true)}
			title="Quick menu (⌘K)"
			class="flex h-[38px] min-w-[38px] items-center justify-center rounded-lg border border-hairline bg-panel px-2 text-muted transition-colors hover:text-fg"
		>
			<Icon name="menu" size={16} class="sm:hidden" />
			<kbd class="hidden text-xs sm:inline">⌘K</kbd>
			<span class="sr-only">Open the quick menu</span>
		</button>
	</div>
</header>
