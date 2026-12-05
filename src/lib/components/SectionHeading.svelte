<script lang="ts">
	let { id, title, meta, index }: { id: string; title: string; meta?: string; index?: number } =
		$props();
</script>

<!-- Headings are a step above body text so a skim lands on them; the // number stays small. -->
<h2
	id="{id}-heading"
	class="mb-6 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xl font-semibold tracking-tight text-fg sm:text-2xl"
>
	<a
		href="#{id}"
		class="text-sm font-normal tracking-normal text-dim tabular-nums hover:text-accent"
		aria-label="Link to {title}"
		>{index === undefined ? '#' : `// ${String(index).padStart(2, '0')}`}</a
	>
	{title}
	{#if meta}<span class="text-sm font-normal tracking-normal text-dim">· {meta}</span>{/if}
</h2>
