<script lang="ts">
	let { label = 'Open to ML roles and contract work' }: { label?: string } = $props();
</script>

<span
	class="inline-flex items-center gap-2 rounded-full border border-hairline bg-bg/70 px-3 py-1 text-xs font-medium text-muted backdrop-blur-sm"
>
	<!-- A soft slate dot marks "available". -->
	<span class="relative flex h-2 w-2" aria-hidden="true">
		<!-- The ping is motion-safe so it never fires under prefers-reduced-motion. -->
		<span
			class="absolute inline-flex h-full w-full rounded-full bg-ok opacity-60 motion-safe:animate-ping"
		></span>
		<span class="relative inline-flex h-2 w-2 rounded-full bg-ok"></span>
	</span>
	{label}
</span>
