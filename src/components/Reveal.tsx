'use client';

import { useEffect, useRef, type ComponentProps } from 'react';
import { prefersReducedMotion } from '@/lib/motion';

type Props = ComponentProps<'div'> & {
	as?: 'div' | 'li' | 'p';
	/** Staggers siblings (ms). */
	delay?: number;
};

/**
 * Lets an element rise into place the first time it scrolls into view (styles in globals.css).
 * Content is visible by default: only elements still below the fold get hidden, and only once
 * JavaScript is running, so nothing is ever lost without it.
 */
export function Reveal({ as = 'div', delay = 0, ...props }: Props) {
	const ref = useRef<HTMLDivElement>(null);
	// All three are plain HTML elements, so one set of props and one ref type fits them.
	const Tag = as as 'div';

	useEffect(() => {
		const node = ref.current;
		if (!node || prefersReducedMotion() || !('IntersectionObserver' in window)) return;
		if (node.getBoundingClientRect().top < innerHeight * 0.92) return;

		node.style.setProperty('--reveal-delay', `${delay}ms`);
		node.classList.add('reveal-pending');
		const show = () => node.classList.replace('reveal-pending', 'reveal-in');
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				show();
				observer.disconnect();
			},
			{ rootMargin: '0px 0px -8% 0px' }
		);
		observer.observe(node);
		// Printing never scrolls, so show everything that is still waiting.
		addEventListener('beforeprint', show);
		return () => {
			removeEventListener('beforeprint', show);
			observer.disconnect();
			node.classList.remove('reveal-pending', 'reveal-in');
		};
	}, [delay]);

	return <Tag ref={ref} {...props} />;
}
