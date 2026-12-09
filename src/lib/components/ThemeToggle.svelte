<script lang="ts">
	import { onMount } from 'svelte';
	import { setTheme, theme, watchTheme, type ThemeChoice } from '$lib/ui.svelte';
	import Icon, { type IconName } from './Icon.svelte';

	const options: { value: ThemeChoice; label: string; icon: IconName }[] = [
		{ value: 'light', label: 'Light theme', icon: 'sun' },
		{ value: 'dark', label: 'Dark theme', icon: 'moon' },
		{ value: 'system', label: 'Match system theme', icon: 'monitor' }
	];

	onMount(watchTheme);
</script>

<div
	role="group"
	aria-label="Colour theme"
	class="inline-flex gap-0.5 rounded-full border border-hairline bg-bg/60 p-0.5"
>
	{#each options as option (option.value)}
		<button
			type="button"
			aria-pressed={theme.choice === option.value}
			aria-label={option.label}
			title={option.label}
			onclick={() => setTheme(option.value)}
			class="flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-300 {theme.choice ===
			option.value
				? 'bg-panel text-fg shadow-sm'
				: 'text-dim hover:text-fg'}"
		>
			<Icon name={option.icon} size={14} />
		</button>
	{/each}
</div>
