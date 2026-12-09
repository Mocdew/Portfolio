<script lang="ts">
	import { onMount } from 'svelte';
	import { prefersReducedMotion } from '$lib/motion/reveal';

	// The final number is in the server-rendered HTML, so it is right without JavaScript and for
	// screen readers (which read the hidden copy, never the moving one).
	let {
		value,
		decimals = 0,
		prefix = '',
		suffix = '',
		delay = 0,
		duration = 1400,
		class: className = ''
	}: {
		value: number;
		decimals?: number;
		prefix?: string;
		suffix?: string;
		delay?: number;
		duration?: number;
		class?: string;
	} = $props();

	const format = (n: number) =>
		`${prefix}${n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;

	// null until the count starts, so the final value is what renders first.
	let shown = $state<string | null>(null);
	let el: HTMLSpanElement;

	onMount(() => {
		if (prefersReducedMotion()) return;
		shown = format(0);
		let frame = 0;
		let timer: ReturnType<typeof setTimeout>;
		const run = () => {
			const start = performance.now();
			const tick = (now: number) => {
				const t = Math.min(1, (now - start) / duration);
				// Exponential ease-out: fast at first, settling softly on the real value.
				const eased = t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
				shown = format(value * eased);
				if (t < 1) frame = requestAnimationFrame(tick);
			};
			frame = requestAnimationFrame(tick);
		};
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				observer.disconnect();
				timer = setTimeout(run, delay);
			},
			{ threshold: 0.6 }
		);
		observer.observe(el);
		return () => {
			observer.disconnect();
			clearTimeout(timer);
			cancelAnimationFrame(frame);
		};
	});
</script>

<span bind:this={el} class="tabular-nums {className}"
	><span aria-hidden="true">{shown ?? format(value)}</span><span class="sr-only"
		>{format(value)}</span
	></span
>
