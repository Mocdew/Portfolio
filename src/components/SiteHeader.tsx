'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { site } from '@/lib/data/site';
import { Icon } from './Icon';
import { QuickMenuButton } from './QuickMenuButton';
import styles from './SiteHeader.module.css';
import { ThemeToggle } from './ThemeToggle';

// Projects and Contact are sections of the home page; the blog and CV are pages of their own.
// `section` is the part of the site a link stands for, so "Projects" stays marked on a case study.
const links = [
	{ href: '/#projects', label: 'Projects', section: '/projects' },
	{ href: '/blog', label: 'Blog', section: '/blog' },
	{ href: '/cv', label: 'CV', section: '/cv' },
	{ href: '/#contact', label: 'Contact' }
];

// A floating pill that stays on screen. Phones get the name and a menu button; the menu (the
// command palette) lists every page. Links swell a little under the pointer, like a dock.
export function SiteHeader() {
	const path = usePathname();
	function current(href: string, section?: string) {
		if (href === path) return 'page';
		if (section && path.startsWith(`${section}/`)) return 'true';
		return undefined;
	}

	return (
		<header className="sticky top-3 z-40 px-3 sm:top-4 sm:px-5">
			<div className="nav-glass mx-auto flex h-14 max-w-3xl items-center gap-1.5 rounded-full border border-hairline pr-2 pl-5 sm:gap-2">
				<Link
					href="/"
					className="mr-auto min-w-0 truncate pt-1 font-sign text-[1.45rem] leading-none text-fg transition-colors hover:text-accent sm:text-[1.7rem]"
				>
					{site.name}
				</Link>
				<nav aria-label="Site" className="hidden sm:block">
					<ul className={`${styles.dock} flex items-center`}>
						{links.map(({ href, label, section }) => {
							const mark = current(href, section);
							return (
								<li key={label}>
									<Link
										href={href}
										aria-current={mark}
										className={`relative flex h-9 items-center rounded-full px-3 text-sm font-medium transition-[color,background-color,scale] duration-300 ease-out-expo hover:bg-panel hover:text-fg ${mark ? 'text-fg' : 'text-muted'}`}
									>
										{label}{' '}
										{mark && (
											<span
												className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-signal"
												aria-hidden="true"
											/>
										)}
									</Link>
								</li>
							);
						})}
					</ul>
				</nav>
				<ThemeToggle />
				<QuickMenuButton
					title="Quick menu (⌘K)"
					className="flex h-9 min-w-9 items-center justify-center rounded-full bg-fg px-3 text-bg transition-transform duration-300 ease-out-expo hover:scale-105 active:scale-95"
				>
					<Icon name="menu" size={16} className="sm:hidden" />{' '}
					<kbd className="hidden font-sans text-xs font-medium sm:inline">⌘K</kbd>{' '}
					<span className="sr-only">Open the quick menu</span>
				</QuickMenuButton>
			</div>
		</header>
	);
}
