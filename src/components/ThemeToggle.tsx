'use client';

import { useEffect } from 'react';
import { light, setTheme, useStore, watchTheme } from '@/lib/ui';

/** The half-filled circle in the corner: flips the page between dark and light. The quick menu can
 * also make it follow the system. */
export function ThemeToggle() {
	const on = useStore(light);
	useEffect(watchTheme, []);

	return (
		<button
			type="button"
			aria-pressed={on}
			aria-label="Light theme"
			onClick={() => setTheme(on ? 'dark' : 'light')}
			className="absolute top-3.5 right-3.5 z-20 flex size-[34px] items-center justify-center rounded-full text-dim transition-[color,scale] duration-200 after:absolute after:-inset-[5px] hover:scale-104 hover:text-fg md:fixed md:top-5 md:right-5 print:hidden"
		>
			<svg
				width="16"
				height="16"
				viewBox="0 0 16 16"
				aria-hidden="true"
				className={`transition-transform duration-250 ${on ? 'rotate-180' : ''}`}
			>
				<circle cx="8" cy="8" r="6.3" fill="none" stroke="currentColor" strokeWidth="1.4" />
				<path d="M8 1.7a6.3 6.3 0 0 0 0 12.6z" fill="currentColor" />
			</svg>
		</button>
	);
}
