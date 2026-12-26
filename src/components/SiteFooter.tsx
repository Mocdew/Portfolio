import { site } from '@/lib/data/site';
import { Icon } from './Icon';
import { Logo } from './Logo';
import { QuickMenuButton } from './QuickMenuButton';

const elsewhere = [
	{ href: site.socials.github, label: 'GitHub', icon: 'github' },
	{ href: site.socials.linkedin, label: 'LinkedIn', icon: 'linkedin' },
	{ href: `mailto:${site.email}`, label: 'Email', icon: 'mail' }
] as const;

export function SiteFooter() {
	return (
		<footer className="mx-auto flex w-full max-w-3xl flex-col items-center gap-4 px-5 pt-10 pb-12 text-sm">
			<Logo size={44} className="text-fg" />
			<p className="text-dim">
				© {new Date().getFullYear()} <span className="text-fg">{site.name}</span>{' '}
				<span aria-hidden="true">·</span> Lagos
			</p>
			<ul className="flex gap-1 text-muted" aria-label="Elsewhere">
				{elsewhere.map(({ href, label, icon }) => (
					<li key={label}>
						<a
							href={href}
							className="flex h-11 w-11 items-center justify-center rounded-full transition-[color,background-color,translate] duration-300 ease-out-expo hover:-translate-y-0.5 hover:bg-panel hover:text-fg"
							aria-label={label}
						>
							<Icon name={icon} size={18} />
						</a>
					</li>
				))}
			</ul>
			<QuickMenuButton className="inline-flex items-center gap-1.5 text-xs text-dim hover:text-fg">
				<span className="sm:hidden">Quick menu →</span>{' '}
				<span className="hidden sm:inline">
					Press <kbd className="rounded border border-hairline px-1 font-sans text-muted">⌘K</kbd>{' '}
					to jump anywhere
				</span>
			</QuickMenuButton>
		</footer>
	);
}
