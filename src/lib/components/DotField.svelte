<script lang="ts">
	import { onMount } from 'svelte';
	import { prefersReducedMotion } from '$lib/motion/reveal';

	// A faint grid of dots behind the hero. Near the pointer the dots swell, lean away and turn
	// slate, like a field of data points reacting to a query. Purely decorative: it is hidden from
	// assistive tech, ignores clicks, sleeps when nothing moves, and is skipped for reduced motion.
	const GAP = 22;
	const REACH = 170;

	let canvas: HTMLCanvasElement;

	onMount(() => {
		if (prefersReducedMotion()) return;
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		let width = 0;
		let height = 0;
		let dpr = 1;
		let dots: { x: number; y: number; heat: number }[] = [];
		// Pointer position in canvas space; far away when the pointer is elsewhere.
		const pointer = { x: -9999, y: -9999, active: false };
		let frame = 0;
		let colors = { dot: '#ddd', hot: '#0e1a24' };

		const readColors = () => {
			const s = getComputedStyle(document.documentElement);
			colors = {
				dot: s.getPropertyValue('--color-hairline').trim() || '#ddd',
				hot: s.getPropertyValue('--color-signal').trim() || '#0e1a24'
			};
		};

		const resize = () => {
			const rect = canvas.getBoundingClientRect();
			dpr = Math.min(2, devicePixelRatio || 1);
			width = rect.width;
			height = rect.height;
			canvas.width = Math.round(width * dpr);
			canvas.height = Math.round(height * dpr);
			dots = [];
			for (let y = GAP / 2; y < height; y += GAP)
				for (let x = GAP / 2; x < width; x += GAP) dots.push({ x, y, heat: 0 });
			draw();
		};

		// Returns true while any dot is still cooling down, so the loop knows when it can sleep.
		const draw = () => {
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			ctx.clearRect(0, 0, width, height);
			let busy = false;
			for (const d of dots) {
				const dx = d.x - pointer.x;
				const dy = d.y - pointer.y;
				const dist = Math.hypot(dx, dy);
				const target = pointer.active ? Math.max(0, 1 - dist / REACH) : 0;
				d.heat += (target - d.heat) * 0.14;
				if (Math.abs(target - d.heat) > 0.01) busy = true;
				const h = d.heat * d.heat;
				const push = h * 7;
				const x = d.x + (dist ? (dx / dist) * push : 0);
				const y = d.y + (dist ? (dy / dist) * push : 0);
				ctx.globalAlpha = 0.9;
				ctx.fillStyle = h > 0.04 ? colors.hot : colors.dot;
				if (h > 0.04) ctx.globalAlpha = 0.25 + h * 0.75;
				ctx.beginPath();
				ctx.arc(x, y, 1.1 + h * 2.4, 0, Math.PI * 2);
				ctx.fill();
			}
			return busy;
		};

		const loop = () => {
			frame = draw() || pointer.active ? requestAnimationFrame(loop) : 0;
		};
		const wake = () => {
			if (!frame) frame = requestAnimationFrame(loop);
		};

		const onMove = (e: PointerEvent) => {
			if (e.pointerType === 'touch') return;
			const rect = canvas.getBoundingClientRect();
			pointer.x = e.clientX - rect.left;
			pointer.y = e.clientY - rect.top;
			pointer.active =
				pointer.x > -REACH &&
				pointer.y > -REACH &&
				pointer.x < width + REACH &&
				pointer.y < height + REACH;
			wake();
		};
		const onLeave = () => {
			pointer.active = false;
			wake();
		};

		// A single sweep after the name signs itself shows the field is alive.
		let intro = 0;
		const sweep = setTimeout(() => {
			const start = performance.now();
			const step = (now: number) => {
				const t = Math.min(1, (now - start) / 1800);
				if (!pointer.active || pointer.x < -REACH) {
					pointer.x = -REACH + (width + REACH * 2) * (1 - Math.pow(1 - t, 3));
					pointer.y = height * (0.35 + 0.25 * Math.sin(t * Math.PI));
					pointer.active = t < 1;
				}
				wake();
				if (t < 1) intro = requestAnimationFrame(step);
				else onLeave();
			};
			intro = requestAnimationFrame(step);
		}, 1900);

		readColors();
		resize();
		const ro = new ResizeObserver(resize);
		ro.observe(canvas);
		const themeWatch = new MutationObserver(() => {
			readColors();
			draw();
		});
		themeWatch.observe(document.documentElement, { attributeFilter: ['data-theme'] });
		addEventListener('pointermove', onMove, { passive: true });
		document.documentElement.addEventListener('pointerleave', onLeave);

		return () => {
			clearTimeout(sweep);
			cancelAnimationFrame(intro);
			cancelAnimationFrame(frame);
			ro.disconnect();
			themeWatch.disconnect();
			removeEventListener('pointermove', onMove);
			document.documentElement.removeEventListener('pointerleave', onLeave);
		};
	});
</script>

<canvas bind:this={canvas} class="field" aria-hidden="true"></canvas>

<style>
	.field {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		pointer-events: none;
		/* Fade the grid out toward the edges so it never meets the page as a hard rectangle. */
		mask-image: radial-gradient(ellipse 70% 75% at 60% 45%, #000 30%, transparent 78%);
		-webkit-mask-image: radial-gradient(ellipse 70% 75% at 60% 45%, #000 30%, transparent 78%);
	}
</style>
