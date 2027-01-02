'use client';

import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '@/lib/motion';
import styles from './ProjectPreview.module.css';

const sentinelRows = [
	{ id: 'TX-40817', who: 'Ade Stores → supplier', amount: '₦184,000' },
	{ id: 'TX-40818', who: 'Payroll → 38 staff', amount: '₦2,410,000' },
	{ id: 'TX-40819', who: '14 accounts → Kemi O.', amount: '₦6,950,000', flag: true },
	{ id: 'TX-40820', who: 'Chidi E. → electricity', amount: '₦21,500' }
];

function Label({ text }: { text: string }) {
	return (
		<p className="mb-3 flex items-center justify-between text-[0.7rem] text-dim">
			<span>{text}</span>
			<span className="rounded-full border border-hairline px-2 py-px">example</span>
		</p>
	);
}

/**
 * Plays a small scripted animation once, the first time the element is mostly in view. Its children
 * describe their own steps in CSS: `armed` holds them at their start, `run` plays them. Without
 * JavaScript, or with reduced motion, neither is set and the final frame shows straight away.
 */
function usePlayOnView() {
	const ref = useRef<HTMLDivElement>(null);
	useEffect(() => {
		const node = ref.current;
		if (!node || prefersReducedMotion() || !('IntersectionObserver' in window)) return;
		node.dataset.play = 'armed';
		const play = () => {
			node.dataset.play = 'run';
		};
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				play();
				observer.disconnect();
			},
			{ threshold: 0.5 }
		);
		observer.observe(node);
		addEventListener('beforeprint', play);
		return () => {
			removeEventListener('beforeprint', play);
			observer.disconnect();
		};
	}, []);
	return ref;
}

// A small moving picture of what each of the main projects does, played once when it scrolls into
// view. Every one is labelled as an example: the figures are illustrative, not results. The
// Can I borrow.ai one uses the "near the threshold" sample applicant from the case study.
export function ProjectPreview({ slug }: { slug: string }) {
	const ref = usePlayOnView();
	return (
		<div
			className={`${styles.pv} relative m-auto w-full max-w-[340px] overflow-hidden rounded-lg border border-hairline bg-bg p-4 text-fg shadow-[0_16px_34px_rgb(0_0_0/0.22)]`}
			aria-hidden="true"
			ref={ref}
		>
			{slug === 'can-i-borrow' ? (
				<>
					<Label text="Sample applicant · $25,000 loan" />
					<div className="grid grid-cols-2 gap-2 text-xs">
						<div className={`${styles.a} rounded-lg bg-panel px-3 py-2`} style={{ '--d': '100ms' }}>
							<span className="text-dim">Credit score</span>{' '}
							<strong className="block text-base font-semibold tabular-nums">677</strong>
						</div>
						<div className={`${styles.a} rounded-lg bg-panel px-3 py-2`} style={{ '--d': '200ms' }}>
							<span className="text-dim">Debt-to-income</span>{' '}
							<strong className="block text-base font-semibold tabular-nums">29%</strong>
						</div>
					</div>
					<div className="mt-4">
						<div className="flex items-baseline justify-between text-xs">
							<span className="text-muted">Chance of default</span>{' '}
							<strong
								className={`${styles.a} text-sm font-semibold tabular-nums`}
								style={{ '--d': '1100ms' }}
							>
								9.4%
							</strong>
						</div>
						<div className="relative mt-1.5 h-2 rounded-full bg-panel">
							<div
								className={`${styles.g} h-full rounded-full bg-accent`}
								style={{ width: '56%', '--d': '350ms' }}
							/>
							{/* Review threshold at 8.5% on a 0–17% scale. */}
							<div
								className="absolute -top-1 bottom-[-0.25rem] w-px bg-fg"
								style={{ left: '50%' }}
							/>
						</div>
						<p
							className="mt-1 text-right text-[0.68rem] text-dim"
							style={{ paddingRight: 'calc(50% - 3rem)' }}
						>
							review line 8.5%
						</p>
					</div>
					<div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
						<span
							className={`${styles.p} inline-flex items-center gap-1.5 rounded-full bg-fg px-2.5 py-1 font-semibold text-bg`}
							style={{ '--d': '1300ms' }}
						>
							<span className="h-1.5 w-1.5 rounded-full bg-bg" />
							Flag for review
						</span>{' '}
						<span className={`${styles.a} text-muted`} style={{ '--d': '1550ms' }}>
							Debt takes 29% of income
						</span>
					</div>
				</>
			) : slug === 'recoup' ? (
				<>
					<Label text="Retrying one failed payment" />
					{[
						{ name: 'Fixed rule', tries: [1, 3, 7], paid: null },
						{ name: 'Recoup', tries: [5], paid: 5 }
					].map((row, r) => (
						<div key={row.name} className={`flex items-center gap-3 ${r ? 'mt-5' : ''}`}>
							<span
								className={`w-16 shrink-0 text-xs ${r ? 'font-semibold text-fg' : 'text-muted'}`}
							>
								{row.name}
							</span>
							<div className="relative h-7 flex-1">
								<div
									className={`${styles.g} absolute top-1/2 h-px w-full bg-hairline`}
									style={{ '--d': `${r * 600}ms` }}
								/>
								{row.tries.map((day, i) => {
									const ok = row.paid === day;
									return (
										<span
											key={day}
											className={`${styles.p} absolute top-1/2 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[0.65rem] font-bold ${ok ? 'bg-accent text-bg' : 'border border-hairline bg-bg text-dim'}`}
											style={{
												left: `${(day / 10) * 100}%`,
												'--d': `${r * 900 + 250 + i * 280}ms`
											}}
										>
											{ok ? '✓' : '✕'}
										</span>
									);
								})}
							</div>
						</div>
					))}
					<div className="mt-2 flex justify-between pl-[4.75rem] text-[0.65rem] text-dim tabular-nums">
						<span>day 0</span>
						<span>day 5</span>
						<span>day 10</span>
					</div>
					<p className={`${styles.a} mt-3 text-xs text-muted`} style={{ '--d': '1700ms' }}>
						<strong className="font-semibold text-fg">Paid on day 5</strong>, after payday, with one
						try instead of three misses.
					</p>
				</>
			) : slug === 'sentinel' ? (
				<>
					<Label text="Scanning today’s transfers" />
					<ul className="space-y-1 text-xs">
						{sentinelRows.map((row, i) => (
							<li
								key={row.id}
								className={`${styles.a} relative flex items-center gap-3 rounded-lg px-2.5 py-1.5 ${row.flag ? styles.flag : ''}`}
								style={{ '--d': `${150 + i * 140}ms` }}
							>
								<span className="min-w-0 flex-1 truncate text-muted">{row.who}</span>{' '}
								<span className="font-medium tabular-nums">{row.amount}</span>
							</li>
						))}
					</ul>
					<div
						className={`${styles.p} mt-3 rounded-lg border border-fg/15 bg-panel px-3 py-2 text-xs`}
						style={{ '--d': '1350ms' }}
					>
						<p className="font-semibold">Fan-in hub · TX-40819</p>
						<p className="mt-0.5 text-muted">14 accounts paid one person within 2 hours.</p>
						<p className="mt-1.5 flex gap-2 text-[0.68rem] text-dim">
							<span className="rounded-full border border-hairline px-2">reason</span>{' '}
							<span className="rounded-full border border-hairline px-2">evidence</span>{' '}
							<span className="rounded-full border border-hairline px-2">fix</span>
						</p>
					</div>
				</>
			) : slug === 'paytrace' ? (
				<>
					<Label text="Where is payment TX-9921?" />
					<div className="relative grid grid-cols-3 gap-2 text-center text-xs">
						<div className="absolute top-5 right-[16%] left-[16%] h-px bg-hairline" />
						<div
							className={`${styles.g} absolute top-5 left-[16%] h-px bg-accent`}
							style={{ width: '68%', '--d': '400ms' }}
						/>
						<span
							className={`${styles.t} absolute top-5 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent`}
						/>
						{[
							{ name: 'Customer', note: 'sent ₦45,000' },
							{ name: 'Paystack', note: 'ref mangled' },
							{ name: 'Shop’s bank', note: 'arrived' }
						].map((node, i) => (
							<div key={node.name} className="relative">
								<span
									className={`${styles.p} mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-bg text-[0.7rem] font-semibold`}
									style={{ '--d': `${i * 450}ms` }}
								>
									{node.name.slice(0, 2)}
								</span>
								<p className="mt-2 font-medium">{node.name}</p>
								<p
									className={`${styles.a} text-[0.68rem] text-dim`}
									style={{ '--d': `${500 + i * 450}ms` }}
								>
									{node.note}
								</p>
							</div>
						))}
					</div>
					<div
						className={`${styles.p} mt-4 rounded-lg bg-panel px-3 py-2 text-xs`}
						style={{ '--d': '1600ms' }}
					>
						<p className="font-semibold">Found it: settled, one day late.</p>
						<p className="mt-0.5 text-muted">
							Matched by amount, name and timing. Next step drafted.
						</p>
					</div>
				</>
			) : slug === 'lendtrial' ? (
				<>
					<Label text="Loan cap ₦50k → ₦75k" />
					<div className="space-y-2.5 text-xs">
						{[
							{ name: 'Current ₦50k', funded: 62, missed: 28 },
							{ name: 'Candidate ₦75k', funded: 78, missed: 36 }
						].map((row, i) => (
							<div key={row.name}>
								<p className={`mb-1 ${i ? 'font-semibold' : 'text-muted'}`}>{row.name}</p>
								<div className="flex items-center gap-2">
									<div className="h-2 flex-1 rounded-full bg-panel">
										<div
											className={`${styles.g} h-full rounded-full ${i ? 'bg-accent' : 'bg-dim'}`}
											style={{ width: `${row.funded}%`, '--d': `${200 + i * 250}ms` }}
										/>
									</div>
									<span className="w-14 text-right text-[0.65rem] text-dim">funded</span>
								</div>
							</div>
						))}
					</div>
					<svg viewBox="0 0 300 70" className="mt-3 h-[70px] w-full overflow-visible" fill="none">
						<line x1="0" x2="300" y1="16" y2="16" className="stroke-fg" strokeDasharray="4 4" />
						<text x="300" y="10" textAnchor="end" className="fill-dim text-[9px]">
							pause line
						</text>
						<path
							className={`${styles.dr} stroke-accent`}
							pathLength="1"
							strokeWidth="2.5"
							strokeLinecap="round"
							d="M0 58 C 40 54, 70 50, 100 46 S 160 40, 200 38 S 260 34, 300 33"
							style={{ '--d': '900ms' }}
						/>
					</svg>
					<p className={`${styles.a} mt-1 text-xs text-muted`} style={{ '--d': '2100ms' }}>
						<strong className="font-semibold text-fg">Misses stay under the line</strong>, so the
						pilot keeps running.
					</p>
				</>
			) : null}
		</div>
	);
}
