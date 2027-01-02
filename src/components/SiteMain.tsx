'use client';

import { ViewTransition, type ReactNode } from 'react';

// Page changes cross-fade through the View Transitions API where the browser has it (styles in
// globals.css).
export function SiteMain({ children }: { children: ReactNode }) {
	return (
		<ViewTransition name="main">
			<main id="main" aria-label="Portfolio content">
				{children}
			</main>
		</ViewTransition>
	);
}
