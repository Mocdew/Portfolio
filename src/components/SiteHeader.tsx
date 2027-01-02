'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { site } from '@/lib/data/site';
import { Logo } from './Logo';
import { ThemeToggle } from './ThemeToggle';

// Pages of this site, then places elsewhere. `section` is the part of the site a link stands for,
// so "Work" stays marked on the projects page and on every case study.
const pages = [
	{ href: '/#work', label: 'Work', section: '/projects' },
	{ href: '/blog', label: 'Writing', section: '/blog' },
	{ href: '/cv', label: 'CV', section: '/cv' }
];
const elsewhere = [
	{ href: site.socials.github, label: 'GitHub' },
	{ href: site.socials.linkedin, label: 'LinkedIn' }
];

export function SiteHeader() {
	const path = usePathname();
	function current(href: string, section: string) {
		if (path === href) return 'page';
		if (path.startsWith(section)) return 'true';
		return undefined;
	}

	return (
		<header className="mb-[38px] flex animate-enter flex-col items-start gap-6 md:mb-[50px] md:flex-row md:items-center md:justify-between">
			<Link
				href="/"
				aria-label={`${site.name}, home`}
				className="relative flex items-center gap-3.5 after:absolute after:inset-x-0 after:-inset-y-[3px]"
			>
				<span className="flex size-10 items-center justify-center rounded-full border border-hairline bg-white bg-clip-padding text-[#0329b4]">
					<Logo size={28} />
				</span>
				<span
					className="-rotate-8 font-name text-[21.6px] leading-none text-fg italic"
					aria-hidden="true"
				>
					Olumide
				</span>
			</Link>
			<nav aria-label="Main">
				<ul className="flex flex-wrap gap-3.5 text-[13.12px] md:gap-[18px]">
					{pages.map(({ href, label, section }) => (
						<li key={label}>
							<Link href={href} aria-current={current(href, section)} className="quiet">
								{label}
							</Link>
						</li>
					))}
					{elsewhere.map(({ href, label }) => (
						<li key={label}>
							<a href={href} target="_blank" rel="noopener noreferrer" className="quiet">
								{label} <span className="sr-only">(opens in a new tab)</span>
							</a>
						</li>
					))}
					<li>
						<a href={`mailto:${site.email}`} className="quiet">
							Email
						</a>
					</li>
				</ul>
			</nav>
			<ThemeToggle />
		</header>
	);
}
