import { site } from '@/lib/data/site';
import { LagosClock } from './LagosClock';
import { QuickMenuButton } from './QuickMenuButton';

export function SiteFooter() {
	return (
		<footer className="mt-9 flex flex-col items-start gap-4 pt-2.5 text-[12.48px] text-dim md:flex-row">
			<p className="mr-auto">
				© {new Date().getFullYear()} {site.name}
			</p>
			<QuickMenuButton className="quiet">
				Quick menu <kbd className="ml-1 hidden font-sans md:inline">⌘K</kbd>
			</QuickMenuButton>
			<p>
				Lagos
				<LagosClock />
			</p>
		</footer>
	);
}
