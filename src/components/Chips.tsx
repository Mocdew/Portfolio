'use client';

import { useHydrated } from '@/lib/ui';

type Props = {
	/** What the chips do, for screen readers. */
	label: string;
	/** The groups, and how many things are in each. */
	options: [name: string, count: number][];
	/** The one picked, or null for all of them. */
	value: string | null;
	onChange: (value: string | null) => void;
	total: number;
};

/** Chips that narrow a list to one group. The first brings everything back. */
export function Chips({ label, options, value, onChange, total }: Props) {
	// Disabled until they work, like the other controls on the site.
	const ready = useHydrated();
	return (
		<div role="group" aria-label={label} className="flex flex-wrap gap-1.5">
			{([[null, total], ...options] as const).map(([name, count]) => (
				<button
					key={name ?? 'All'}
					type="button"
					disabled={!ready}
					aria-pressed={value === name}
					onClick={() => onChange(name)}
					className={`min-h-[35px] rounded-full border px-3.5 text-[13.28px] font-semibold transition-[color,background-color,border-color,scale] duration-180 active:scale-98 ${value === name ? 'border-fg bg-fg text-bg' : 'border-hairline text-dim hover:border-fg/24 hover:text-fg'}`}
				>
					{name ?? 'All'} <span className="ml-0.5 font-normal tabular-nums">{count}</span>
				</button>
			))}
		</div>
	);
}
