'use client';

import { useState } from 'react';
import { useHydrated } from '@/lib/ui';

type InvoiceCase = {
	id: string;
	label: string;
	plan: string;
	failureReason: string;
	activeProb: number;
	ladderSchedule: { day: string; note: string }[];
	ladderExpected: number;
	recoupAction: 'retry' | 'stop';
	recoupSchedule: { day: string; note: string }[];
	recoupExpected: number;
	why: string;
};

type GateCheckpoint = {
	day: number;
	verdict: 'HOLD' | 'SWITCH';
	exploreShare: string;
	estimate: number | null;
	low: number | null;
	high: number | null;
	summary: string;
};

const invoiceCases: InvoiceCase[] = [
	{
		id: 'outage',
		label: 'Issuer timeout',
		plan: '$49/mo · 9 months tenure',
		failureReason: 'HTTP 502 gateway / issuer timeout',
		activeProb: 94,
		ladderSchedule: [
			{ day: 'Day 1', note: 'Fixed retry 1' },
			{ day: 'Day 3', note: 'Fixed retry 2' },
			{ day: 'Day 7', note: 'Fixed retry 3' }
		],
		ladderExpected: 34.1,
		recoupAction: 'retry',
		recoupSchedule: [
			{ day: '+4 hrs', note: 'Fast outage probe' },
			{ day: 'Day 2', note: 'Follow-up retry' },
			{ day: 'Day 6', note: 'Final scheduled try' }
		],
		recoupExpected: 43.8,
		why: 'Cure model scores the customer as active (94%). A fast retry catches the bank once its system recovers instead of waiting a full day.'
	},
	{
		id: 'payday',
		label: 'Pre-payday shortfall',
		plan: '$39/mo · failed on the 22nd',
		failureReason: 'Insufficient funds (historically funded near month-end)',
		activeProb: 81,
		ladderSchedule: [
			{ day: 'Day 1 (23rd)', note: 'Declined again' },
			{ day: 'Day 3 (25th)', note: 'Declined again' },
			{ day: 'Day 7 (29th)', note: 'Exhausted before payday' }
		],
		ladderExpected: 11.4,
		recoupAction: 'retry',
		recoupSchedule: [
			{ day: 'Day 8 (30th)', note: 'Payday window retry' },
			{ day: 'Day 10 (2nd)', note: 'Cleared-salary retry' },
			{ day: 'Day 14 (6th)', note: 'Fallback before card prompt' }
		],
		recoupExpected: 26.9,
		why: 'The fixed 1/3/7-day ladder burns every retry before the 30th. Recoup holds fire until the customer’s funding hazard peaks.'
	},
	{
		id: 'churned',
		label: 'Dead card / churned',
		plan: '$29/mo · 2 prior failed cycles',
		failureReason: 'Do not honour · no recent account activity',
		activeProb: 11,
		ladderSchedule: [
			{ day: 'Day 1', note: 'Wasted retry fee' },
			{ day: 'Day 3', note: 'Wasted retry fee' },
			{ day: 'Day 7', note: 'Network retry penalty risk' }
		],
		ladderExpected: 1.2,
		recoupAction: 'stop',
		recoupSchedule: [{ day: 'Immediate', note: 'Stop retries · send card-update link' }],
		recoupExpected: 4.85,
		why: 'Mixture-cure model separates "not funded yet" from "gone" (89% churned). Stopping immediately saves retry budget and asks for a working card.'
	}
];

// Anchored to the 45-day simulated rollout reported in the Recoup case study.
const checkpoints: GateCheckpoint[] = [
	{
		day: 0,
		verdict: 'HOLD',
		exploreShare: '0% (historical logs only)',
		estimate: null,
		low: null,
		high: null,
		summary:
			'Historical logs never tried the timings the planner prefers, so offline data alone has no overlap to prove a gain.'
	},
	{
		day: 14,
		verdict: 'HOLD',
		exploreShare: '20% Thompson-sampled exploration',
		estimate: 1.02,
		low: -0.85,
		high: 2.9,
		summary:
			'Logged propensities let doubly-robust evaluation score the planner, but the 95% interval still dips below $0.00.'
	},
	{
		day: 28,
		verdict: 'HOLD',
		exploreShare: '20% Thompson-sampled exploration',
		estimate: 1.44,
		low: -0.31,
		high: 3.18,
		summary:
			'Evidence narrows as more exploration cohorts resolve, while the fixed ladder safely handles 80% of failed invoices.'
	},
	{
		day: 35,
		verdict: 'HOLD',
		exploreShare: '20% Thompson-sampled exploration',
		estimate: 1.73,
		low: -0.06,
		high: 3.52,
		summary:
			'Sample size threshold is met, yet the lower bound (-$0.06) still permits a zero improvement. Gate refuses to switch.'
	},
	{
		day: 42,
		verdict: 'SWITCH',
		exploreShare: 'Promoted to live policy',
		estimate: 2.04,
		low: 0.39,
		high: 3.79,
		summary:
			'+$2.04 per failed invoice with 95% interval +$0.39 to +$3.79. Entire interval clears $0.00, so the planner takes over.'
	}
];

const usd = (v: number) => `${v < 0 ? '-' : v > 0 ? '+' : ''}$${Math.abs(v).toFixed(2)}`;
const scaleMin = -1.5;
const scaleMax = 4.5;
const toPct = (v: number) => ((v - scaleMin) / (scaleMax - scaleMin)) * 100;

export function RecoupWalkthrough() {
	// The controls stay disabled until they work.
	const ready = useHydrated();
	const [tab, setTab] = useState<'planner' | 'gate'>('planner');
	const [selected, setSelected] = useState(invoiceCases[1]);
	const [stepIndex, setStepIndex] = useState(4);
	const point = checkpoints[stepIndex];

	return (
		<div className="rounded-md border border-hairline bg-panel p-4 sm:p-6">
			<div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
				<div>
					<p className="text-[11px] tracking-[0.2em] text-dim uppercase">
						Operator console specimen
					</p>
					<p className="mt-1 text-sm font-semibold text-fg">
						Recoup · Schedule planner &amp; rollout gate
					</p>
				</div>
				<div
					className="flex rounded border border-hairline bg-bg p-0.5 text-xs"
					role="group"
					aria-label="Console mode"
				>
					<button
						type="button"
						disabled={!ready}
						aria-pressed={tab === 'planner'}
						onClick={() => setTab('planner')}
						className={`rounded-sm px-2.5 py-1 transition-colors ${tab === 'planner' ? 'bg-fg font-semibold text-bg' : 'text-muted hover:text-fg'}`}
					>
						Retry planner
					</button>{' '}
					<button
						type="button"
						disabled={!ready}
						aria-pressed={tab === 'gate'}
						onClick={() => setTab('gate')}
						className={`rounded-sm px-2.5 py-1 transition-colors ${tab === 'gate' ? 'bg-fg font-semibold text-bg' : 'text-muted hover:text-fg'}`}
					>
						Rollout gate
					</button>
				</div>
			</div>
			<p id="recoup-disclosure" className="mt-3 font-sans text-xs leading-relaxed text-muted">
				Interactive UI specimen illustrating how Recoup separates active from churned accounts and
				holds deployment until the 95% confidence interval clears zero in the 45-day simulation.
			</p>
			{tab === 'planner' ? (
				<>
					<fieldset disabled={!ready} aria-describedby="recoup-disclosure" className="mt-5 min-w-0">
						<legend className="mb-2 text-xs font-semibold text-fg">
							Failed-invoice decline profile
						</legend>
						<div className="grid gap-2 sm:grid-cols-3">
							{invoiceCases.map((item) => (
								<label key={item.id} className="block cursor-pointer">
									<input
										type="radio"
										name="recoup-invoice-case"
										value={item.id}
										checked={selected.id === item.id}
										onChange={() => setSelected(item)}
										className="peer sr-only"
									/>
									<span className="flex min-h-11 items-center justify-center rounded border border-hairline px-3 py-2 text-center text-xs text-muted peer-checked:border-accent peer-checked:bg-accent/5 peer-checked:font-semibold peer-checked:text-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent hover:border-muted">
										{item.label}
									</span>
								</label>
							))}
						</div>
					</fieldset>
					<div className="mt-5 grid gap-4 sm:grid-cols-2" aria-live="polite">
						<div className="min-w-0 rounded border border-hairline bg-bg p-4">
							<div className="flex flex-wrap items-baseline justify-between gap-2">
								<span className="text-xs font-semibold text-muted">Fixed 1 / 3 / 7-day ladder</span>{' '}
								<span className="text-xs text-muted tabular-nums">
									${selected.ladderExpected.toFixed(2)} expected
								</span>
							</div>
							<p className="mt-1 font-sans text-xs text-dim">{selected.plan}</p>
							<ol className="mt-3 space-y-2 border-t border-hairline pt-3 text-xs">
								{selected.ladderSchedule.map((step) => (
									<li key={step.day} className="flex items-baseline justify-between gap-2">
										<span className="font-semibold text-fg tabular-nums">{step.day}</span>{' '}
										<span className="font-sans text-muted">{step.note}</span>
									</li>
								))}
							</ol>
						</div>
						<div className="min-w-0 rounded border border-accent/40 bg-bg p-4">
							<div className="flex flex-wrap items-baseline justify-between gap-2">
								<span className="text-xs font-semibold text-accent">Recoup planned schedule</span>{' '}
								<span className="text-xs font-semibold text-fg tabular-nums">
									${selected.recoupExpected.toFixed(2)} expected
								</span>
							</div>
							<p className="mt-1 font-sans text-xs text-muted">
								Cure model P(still active):{' '}
								<strong className="text-fg tabular-nums">{selected.activeProb}%</strong>
							</p>
							<ol className="mt-3 space-y-2 border-t border-hairline pt-3 text-xs">
								{selected.recoupSchedule.map((step) => (
									<li key={step.day} className="flex items-baseline justify-between gap-2">
										<span className="font-semibold text-accent tabular-nums">{step.day}</span>{' '}
										<span className="font-sans text-fg">{step.note}</span>
									</li>
								))}
							</ol>
						</div>
					</div>
					<div className="mt-4 rounded border border-hairline bg-bg px-4 py-3 font-sans text-xs leading-relaxed text-muted">
						<strong className="font-semibold text-fg">Signal:</strong> {selected.failureReason}.{' '}
						{selected.why}
					</div>
				</>
			) : (
				<div className="mt-5">
					<div className="flex flex-wrap items-baseline justify-between gap-2">
						<label htmlFor="recoup-gate-day" className="text-xs font-semibold text-fg">
							Simulated rollout checkpoint
						</label>
						<span className="text-sm font-semibold text-fg tabular-nums">
							Day {point.day} of 45
						</span>
					</div>
					<input
						id="recoup-gate-day"
						type="range"
						min="0"
						max={checkpoints.length - 1}
						step="1"
						value={stepIndex}
						disabled={!ready}
						aria-valuetext={`Day ${point.day}: ${point.verdict}`}
						aria-describedby="recoup-disclosure"
						onChange={(e) => setStepIndex(e.currentTarget.valueAsNumber)}
						className="mt-1 block h-9 w-full cursor-pointer accent-accent"
					/>
					<div
						className="flex justify-between text-[11px] text-dim tabular-nums"
						aria-hidden="true"
					>
						{checkpoints.map((cp) => (
							<span key={cp.day}>Day {cp.day}</span>
						))}
					</div>
					<div
						className="mt-4 rounded border border-hairline bg-bg p-4"
						aria-live="polite"
						aria-atomic="true"
					>
						<div className="flex flex-wrap items-center justify-between gap-2">
							<div>
								<p className="text-xs text-muted">Deployment gate verdict</p>
								<div className="mt-1 flex flex-wrap items-baseline gap-3">
									<span
										className={`rounded border px-2 py-0.5 text-sm font-semibold tracking-wider ${point.verdict === 'SWITCH' ? 'border-accent bg-accent/5 text-accent' : 'border-hairline text-fg'}`}
									>
										{point.verdict}
									</span>{' '}
									<span className="text-xs text-muted">{point.exploreShare}</span>
								</div>
							</div>
							<div className="text-right">
								<p className="text-xs text-muted">Estimated gain / invoice (95% CI)</p>
								<p className="mt-1 text-sm font-semibold text-fg tabular-nums">
									{point.estimate !== null && point.low !== null && point.high !== null ? (
										<>
											{usd(point.estimate)}{' '}
											<span className="font-normal text-muted">
												({usd(point.low)} to {usd(point.high)})
											</span>
										</>
									) : (
										<>No overlap yet</>
									)}
								</p>
							</div>
						</div>
						<div className="relative mt-5 h-3 rounded-sm bg-hairline" aria-hidden="true">
							<div
								className="absolute -inset-y-1.5 w-px bg-fg"
								title="$0.00 threshold"
								style={{ left: `${toPct(0)}%` }}
							/>
							{point.low !== null && point.high !== null && point.estimate !== null && (
								<>
									<div
										className={`absolute inset-y-0.5 rounded-sm ${point.verdict === 'SWITCH' ? 'bg-accent' : 'bg-muted/60'}`}
										style={{
											left: `${toPct(point.low)}%`,
											width: `${Math.max(2, toPct(point.high) - toPct(point.low))}%`
										}}
									/>
									<div
										className="absolute -inset-y-0.5 w-1 rounded-sm bg-fg"
										style={{ left: `${toPct(point.estimate)}%` }}
									/>
								</>
							)}
						</div>
						<div
							className="mt-2 flex justify-between text-[11px] text-dim tabular-nums"
							aria-hidden="true"
						>
							<span>-$1.50</span> <span>$0.00 switch gate</span> <span>+$4.50</span>
						</div>
						<p className="mt-3 border-t border-hairline pt-3 font-sans text-xs leading-relaxed text-muted">
							{point.summary}
						</p>
					</div>
				</div>
			)}
		</div>
	);
}
