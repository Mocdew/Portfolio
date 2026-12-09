<script lang="ts" module>
	let signedThisVisit = false;
</script>

<script lang="ts">
	import { onMount } from 'svelte';

	// The name signs itself once per visit: a left-to-right wipe at pen speed, then the slate
	// underline strokes in. Coming back to the home page later in the visit shows it already signed.
	let { name }: { name: string } = $props();

	let animate = $state(!signedThisVisit);
	onMount(() => {
		signedThisVisit = true;
	});
</script>

<span class="signature" class:animate aria-hidden="true">
	<span class="ink">{name}</span>
	<svg class="stroke" viewBox="0 0 600 12" preserveAspectRatio="none" focusable="false">
		<path d="M3 9 C 140 5, 300 3, 450 5 S 575 8, 597 5" pathLength="1" />
	</svg>
</span>

<style>
	/* The size lives here so the underline's em units follow the name, not the body text. */
	.signature {
		position: relative;
		display: inline-block;
		font-size: clamp(2.6rem, 11.5vw, 6.25rem);
		/* Script swashes reach past the glyph box; padding keeps them inside the clip. */
		padding: 0.08em 0.25em 0.3em 0.06em;
		margin: -0.08em -0.25em -0.3em -0.06em;
	}
	.ink {
		display: block;
		font-family: var(--font-sign);
		line-height: 0.95;
		letter-spacing: 0.005em;
		color: var(--color-fg);
		white-space: nowrap;
	}
	.stroke {
		position: absolute;
		left: 0.12em;
		bottom: 0.24em;
		width: calc(100% - 0.3em);
		height: 0.12em;
		overflow: visible;
	}
	.stroke path {
		fill: none;
		stroke: var(--color-signal);
		stroke-width: 3.5;
		stroke-linecap: round;
		stroke-dasharray: 1 2;
		stroke-dashoffset: 0;
	}

	@media (prefers-reduced-motion: no-preference) {
		.animate .ink {
			animation: sign 1.7s cubic-bezier(0.45, 0.05, 0.3, 1) 150ms both;
		}
		.animate .stroke path {
			/* Starts once the wipe has reached the last letter, and runs the way the pen moved. */
			animation: underline 0.9s cubic-bezier(0.16, 1, 0.3, 1) 1.85s both;
		}
	}

	@keyframes sign {
		from {
			clip-path: inset(-20% 100% -40% 0);
		}
		to {
			clip-path: inset(-20% -10% -40% 0);
		}
	}
	@keyframes underline {
		from {
			stroke-dashoffset: 1;
		}
		to {
			stroke-dashoffset: 0;
		}
	}
</style>
