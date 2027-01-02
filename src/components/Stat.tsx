import type { ReactNode } from 'react';

/** A project's number on a dark glass tile, for putting on its colours. */
export function Stat({ children }: { children: ReactNode }) {
	return (
		<span className="inline-flex h-12 items-center rounded-xl border border-white/24 bg-[#0a0a0a]/56 px-3.5 text-[17px] font-bold tracking-[-0.01em] text-white tabular-nums shadow-[0_16px_34px_rgb(0_0_0/0.22)]">
			{children}
		</span>
	);
}
