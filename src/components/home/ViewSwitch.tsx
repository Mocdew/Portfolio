'use client';

import { views, type View } from '@/lib/data/home';
import { useHydrated } from '@/lib/ui';

export function ViewSwitch({ view, onChange }: { view: View; onChange: (view: View) => void }) {
	// Disabled until it works, like the other controls on the site.
	const ready = useHydrated();
	return (
		<div
			role="group"
			aria-label="Show work in"
			className="mt-0.5 grid w-full grid-cols-4 gap-0.5 rounded-full border border-hairline bg-panel/72 p-[3px] md:max-w-[372px]"
		>
			{views.map(({ id, label }) => (
				<button
					key={id}
					type="button"
					disabled={!ready}
					aria-pressed={view === id}
					onClick={() => onChange(id)}
					className={`relative min-h-[35px] rounded-full px-2 text-[13.28px] font-semibold transition-[color,background-color,scale] duration-180 after:absolute after:-inset-x-px after:-inset-y-[5px] active:scale-98 ${view === id ? 'bg-fg text-bg shadow-[0_8px_18px_rgb(0_0_0/0.12)]' : 'text-dim hover:text-fg'}`}
				>
					{label}
				</button>
			))}
		</div>
	);
}
