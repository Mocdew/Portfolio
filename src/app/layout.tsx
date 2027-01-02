import '@fontsource-variable/geist-mono';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { ReactNode } from 'react';
import { CommandPalette } from '@/components/CommandPalette';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteMain } from '@/components/SiteMain';
import { Toast } from '@/components/Toast';
import './globals.css';

// Applies the theme before first paint, so a reload never flashes the wrong one. Dark is the
// default; a saved "light" or "system" changes it. Kept in step with apply() in lib/ui.ts.
const themeScript = `try {
	var t = localStorage.getItem('theme');
	if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
	if (t === 'light') document.documentElement.setAttribute('data-theme', 'light');
} catch (e) {}`;

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		// The theme script changes <html> before React loads, hence suppressHydrationWarning.
		<html lang="en" data-theme="dark" data-scroll-behavior="smooth" suppressHydrationWarning>
			<head>
				<meta name="text-scale" content="scale" />
				<meta name="theme-color" content="#0e0e0e" />
				<script dangerouslySetInnerHTML={{ __html: themeScript }} />
			</head>
			<body>
				<a
					href="#main"
					className="sr-only z-50 rounded bg-fg px-3 py-2 text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
				>
					Skip to content
				</a>
				{/* The page itself is what the stickers and the theme button are placed against. */}
				<div className="relative min-h-screen overflow-clip">
					<div className="mx-auto w-[min(560px,100%-32px)] pt-[72px] pb-14 md:w-[min(560px,100%-48px)] md:pt-[88px] md:pb-[72px]">
						<SiteHeader />
						<SiteMain>{children}</SiteMain>
						<SiteFooter />
					</div>
				</div>
				<CommandPalette />
				<Toast />
				<Analytics />
				{/* Real-user Core Web Vitals, reported in the Vercel dashboard's Speed Insights tab. */}
				<SpeedInsights />
			</body>
		</html>
	);
}
