'use client';

import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/lib/motion';

type Props = { value: number; prefix?: string; suffix?: string; delay?: number; duration?: number };

// The final number is in the prerendered HTML, so it is right without JavaScript and for screen
// readers (which read the hidden copy, never the moving one). The count writes to the DOM directly,
// so it doesn't re-render the component on every frame.
export function CountUp({ value, prefix = '', suffix = '', delay = 0, duration = 1400 }: Props) {
	const ref = useRef<HTMLSpanElement>(null);
	const final = `${prefix}${value.toLocaleString('en-US')}${suffix}`;

	useEffect(() => {
		const el = ref.current;
		if (!el || prefersReducedMotion()) return;
		const show = (n: number) => {
			el.textContent = `${prefix}${Math.round(n).toLocaleString('en-US')}${suffix}`;
		};
		show(0);
		let frame = 0;
		let timer: ReturnType<typeof setTimeout>;
		const run = () => {
			const start = performance.now();
			const tick = (now: number) => {
				const t = Math.min(1, (now - start) / duration);
				// Exponential ease-out: fast at first, settling softly on the real value.
				show(value * (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)));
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
			show(value);
		};
	}, [value, prefix, suffix, delay, duration]);

	return (
		<span className="tabular-nums">
			<span ref={ref} aria-hidden="true">
				{final}
			</span>
			<span className="sr-only">{final}</span>
		</span>
	);
}
