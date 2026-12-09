import type { Action } from 'svelte/action';

/** Respect the visitor's motion setting everywhere motion is optional. */
export const prefersReducedMotion = () =>
	typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Lets an element rise into place the first time it scrolls into view (styles in layout.css).
 * Content is visible by default: only elements still below the fold get hidden, and only once
 * JavaScript is running, so nothing is ever lost without it. `delay` staggers siblings (ms).
 */
export const reveal: Action<HTMLElement, number | undefined> = (node, delay = 0) => {
	if (prefersReducedMotion() || !('IntersectionObserver' in window)) return;
	if (node.getBoundingClientRect().top < innerHeight * 0.92) return;

	node.style.setProperty('--reveal-delay', `${delay}ms`);
	node.classList.add('reveal-pending');
	const observer = new IntersectionObserver(
		([entry]) => {
			if (!entry.isIntersecting) return;
			node.classList.replace('reveal-pending', 'reveal-in');
			observer.disconnect();
		},
		{ rootMargin: '0px 0px -8% 0px' }
	);
	observer.observe(node);
	// Printing never scrolls, so show everything that is still waiting.
	const show = () => node.classList.replace('reveal-pending', 'reveal-in');
	addEventListener('beforeprint', show);
	return {
		destroy() {
			removeEventListener('beforeprint', show);
			observer.disconnect();
			node.classList.remove('reveal-pending', 'reveal-in');
		}
	};
};

/**
 * Plays a small scripted animation once, the first time the element is mostly in view. Children
 * describe their own steps with CSS (see ProjectPreview.svelte): `armed` holds them at their start,
 * `play` runs them. Without JavaScript, or with reduced motion, neither class is set and the final
 * frame shows straight away.
 */
export const playOnView: Action<HTMLElement> = (node) => {
	if (prefersReducedMotion() || !('IntersectionObserver' in window)) return;
	node.classList.add('armed');
	const play = () => node.classList.add('play');
	const observer = new IntersectionObserver(
		([entry]) => {
			if (!entry.isIntersecting) return;
			play();
			observer.disconnect();
		},
		{ threshold: 0.5 }
	);
	observer.observe(node);
	addEventListener('beforeprint', play);
	return {
		destroy() {
			removeEventListener('beforeprint', play);
			observer.disconnect();
		}
	};
};
