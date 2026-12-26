import '@fontsource-variable/geist';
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

// Applies the theme before first paint, so a reload never flashes the wrong one. Light is the
// default; a saved "dark" or "system" changes it. Kept in step with apply() in lib/ui.ts.
const themeScript = `try {
	var t = localStorage.getItem('theme');
	if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
	if (t === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
} catch (e) {}`;

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		// The theme script changes <html> before React loads, hence suppressHydrationWarning.
		<html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
			<head>
				<meta name="text-scale" content="scale" />
				<meta name="theme-color" content="#ffffff" />
				<script dangerouslySetInnerHTML={{ __html: themeScript }} />
			</head>
			<body>
				<a
					href="#main"
					className="sr-only z-50 rounded bg-fg px-3 py-2 text-bg focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
				>
					Skip to content
				</a>
				<div className="relative flex min-h-screen flex-col overflow-x-clip">
					<SiteHeader />
					<SiteMain>{children}</SiteMain>
					<SiteFooter />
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
