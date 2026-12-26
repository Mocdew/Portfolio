'use client';

import { useEffect, useRef } from 'react';
import { copy } from '@/lib/ui';

/** A post's rendered Markdown. Highlighting happens at build time, so the copy button on each code
 * block is added here rather than in the Markdown. */
export function PostBody({ html }: { html: string }) {
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const buttons = [...ref.current!.querySelectorAll('pre')].map((pre) => {
			const button = document.createElement('button');
			button.type = 'button';
			button.className = 'copy-code';
			button.textContent = 'copy';
			button.setAttribute('aria-label', 'Copy code');
			const code = pre.querySelector('code') ?? pre;
			button.addEventListener('click', () => copy(code.textContent ?? '', 'Code'));
			pre.append(button);
			return button;
		});
		return () => buttons.forEach((button) => button.remove());
	}, [html]);

	return (
		<div
			ref={ref}
			className="post prose mt-12 max-w-none"
			dangerouslySetInnerHTML={{ __html: html }}
		/>
	);
}
