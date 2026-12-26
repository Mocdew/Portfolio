'use client';

import { usePathname } from 'next/navigation';
import { ViewTransition, type ReactNode } from 'react';

// Page changes cross-fade through the View Transitions API where the browser has it (styles in
// globals.css). The CV uses the full width; every other page sits in a reading column.
export function SiteMain({ children }: { children: ReactNode }) {
	const isCv = usePathname() === '/cv';
	return (
		<ViewTransition name="main">
			<main
				id="main"
				aria-label="Portfolio content"
				className={`mx-auto w-full flex-1 ${isCv ? 'max-w-[85rem]' : 'max-w-3xl px-5 sm:px-8'}`}
			>
				{children}
			</main>
		</ViewTransition>
	);
}
