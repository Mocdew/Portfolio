<script lang="ts">
	import { onMount } from 'svelte';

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

	let ready = $state(false);
	let tab = $state<'planner' | 'gate'>('planner');
	let selected = $state<InvoiceCase>(invoiceCases[1]);
	let stepIndex = $state(4);
	const point = $derived(checkpoints[stepIndex]);

	onMount(() => {
		ready = true;
	});
</script>

<div class="rounded-md border border-hairline bg-panel p-4 sm:p-6">
	<div class="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
		<div>
			<p class="text-[11px] tracking-[0.2em] text-dim uppercase">Operator console specimen</p>
			<p class="mt-1 text-sm font-semibold text-fg">Recoup · Schedule planner &amp; rollout gate</p>
		</div>
		<div
			class="flex rounded border border-hairline bg-bg p-0.5 text-xs"
			role="group"
			aria-label="Console mode"
		>
			<button
				type="button"
				disabled={!ready}
				aria-pressed={tab === 'planner'}
				onclick={() => (tab = 'planner')}
				class="rounded-sm px-2.5 py-1 transition-colors {tab === 'planner'
					? 'bg-fg font-semibold text-bg'
					: 'text-muted hover:text-fg'}"
			>
				Retry planner
			</button>
			<button
				type="button"
				disabled={!ready}
				aria-pressed={tab === 'gate'}
				onclick={() => (tab = 'gate')}
				class="rounded-sm px-2.5 py-1 transition-colors {tab === 'gate'
					? 'bg-fg font-semibold text-bg'
					: 'text-muted hover:text-fg'}"
			>
				Rollout gate
			</button>
		</div>
	</div>

	<p id="recoup-disclosure" class="mt-3 font-sans text-xs leading-relaxed text-muted">
		Interactive UI specimen illustrating how Recoup separates active from churned accounts and holds
		deployment until the 95% confidence interval clears zero in the 45-day simulation.
	</p>

	{#if tab === 'planner'}
		<fieldset disabled={!ready} aria-describedby="recoup-disclosure" class="mt-5 min-w-0">
			<legend class="mb-2 text-xs font-semibold text-fg">Failed-invoice decline profile</legend>
			<div class="grid gap-2 sm:grid-cols-3">
				{#each invoiceCases as item (item.id)}
					<label class="block cursor-pointer">
						<input
							type="radio"
							name="recoup-invoice-case"
							value={item.id}
							checked={selected.id === item.id}
							onchange={() => (selected = item)}
							class="peer sr-only"
						/>
						<span
							class="flex min-h-11 items-center justify-center rounded border border-hairline px-3 py-2 text-center text-xs text-muted peer-checked:border-accent peer-checked:bg-accent/5 peer-checked:font-semibold peer-checked:text-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent hover:border-muted"
						>
							{item.label}
						</span>
					</label>
				{/each}
			</div>
		</fieldset>

		<div class="mt-5 grid gap-4 sm:grid-cols-2" aria-live="polite">
			<div class="min-w-0 rounded border border-hairline bg-bg p-4">
				<div class="flex flex-wrap items-baseline justify-between gap-2">
					<span class="text-xs font-semibold text-muted">Fixed 1 / 3 / 7-day ladder</span>
					<span class="text-xs text-muted tabular-nums">
						${selected.ladderExpected.toFixed(2)} expected
					</span>
				</div>
				<p class="mt-1 font-sans text-xs text-dim">{selected.plan}</p>
				<ol class="mt-3 space-y-2 border-t border-hairline pt-3 text-xs">
					{#each selected.ladderSchedule as step (step.day)}
						<li class="flex items-baseline justify-between gap-2">
							<span class="font-semibold text-fg tabular-nums">{step.day}</span>
							<span class="font-sans text-muted">{step.note}</span>
						</li>
					{/each}
				</ol>
			</div>

			<div class="min-w-0 rounded border border-accent/40 bg-bg p-4">
				<div class="flex flex-wrap items-baseline justify-between gap-2">
					<span class="text-xs font-semibold text-accent">Recoup planned schedule</span>
					<span class="text-xs font-semibold text-fg tabular-nums">
						${selected.recoupExpected.toFixed(2)} expected
					</span>
				</div>
				<p class="mt-1 font-sans text-xs text-muted">
					Cure model P(still active): <strong class="text-fg tabular-nums"
						>{selected.activeProb}%</strong
					>
				</p>
				<ol class="mt-3 space-y-2 border-t border-hairline pt-3 text-xs">
					{#each selected.recoupSchedule as step (step.day)}
						<li class="flex items-baseline justify-between gap-2">
							<span class="font-semibold text-accent tabular-nums">{step.day}</span>
							<span class="font-sans text-fg">{step.note}</span>
						</li>
					{/each}
				</ol>
			</div>
		</div>

		<div
			class="mt-4 rounded border border-hairline bg-bg px-4 py-3 font-sans text-xs leading-relaxed text-muted"
		>
			<strong class="font-semibold text-fg">Signal:</strong>
			{selected.failureReason}. {selected.why}
		</div>
	{:else}
		<div class="mt-5">
			<div class="flex flex-wrap items-baseline justify-between gap-2">
				<label for="recoup-gate-day" class="text-xs font-semibold text-fg">
					Simulated rollout checkpoint
				</label>
				<span class="text-sm font-semibold text-fg tabular-nums">Day {point.day} of 45</span>
			</div>
			<input
				id="recoup-gate-day"
				type="range"
				min="0"
				max={checkpoints.length - 1}
				step="1"
				value={stepIndex}
				disabled={!ready}
				aria-valuetext="Day {point.day}: {point.verdict}"
				aria-describedby="recoup-disclosure"
				oninput={(e) => (stepIndex = e.currentTarget.valueAsNumber)}
				class="mt-1 block h-9 w-full cursor-pointer accent-accent"
			/>
			<div class="flex justify-between text-[11px] text-dim tabular-nums" aria-hidden="true">
				{#each checkpoints as cp (cp.day)}
					<span>Day {cp.day}</span>
				{/each}
			</div>

			<div
				class="mt-4 rounded border border-hairline bg-bg p-4"
				aria-live="polite"
				aria-atomic="true"
			>
				<div class="flex flex-wrap items-center justify-between gap-2">
					<div>
						<p class="text-xs text-muted">Deployment gate verdict</p>
						<div class="mt-1 flex flex-wrap items-baseline gap-3">
							<span
								class="rounded border px-2 py-0.5 text-sm font-semibold tracking-wider {point.verdict ===
								'SWITCH'
									? 'border-accent bg-accent/5 text-accent'
									: 'border-hairline text-fg'}"
							>
								{point.verdict}
							</span>
							<span class="text-xs text-muted">{point.exploreShare}</span>
						</div>
					</div>
					<div class="text-right">
						<p class="text-xs text-muted">Estimated gain / invoice (95% CI)</p>
						<p class="mt-1 text-sm font-semibold text-fg tabular-nums">
							{#if point.estimate !== null && point.low !== null && point.high !== null}
								{usd(point.estimate)}
								<span class="font-normal text-muted">({usd(point.low)} to {usd(point.high)})</span>
							{:else}
								No overlap yet
							{/if}
						</p>
					</div>
				</div>

				<div class="relative mt-5 h-3 rounded-sm bg-hairline" aria-hidden="true">
					<div
						class="absolute -inset-y-1.5 w-px bg-fg"
						style:left="{toPct(0)}%"
						title="$0.00 threshold"
					></div>
					{#if point.low !== null && point.high !== null && point.estimate !== null}
						<div
							class="absolute inset-y-0.5 rounded-sm {point.verdict === 'SWITCH'
								? 'bg-accent'
								: 'bg-muted/60'}"
							style:left="{toPct(point.low)}%"
							style:width="{Math.max(2, toPct(point.high) - toPct(point.low))}%"
						></div>
						<div
							class="absolute -inset-y-0.5 w-1 rounded-sm bg-fg"
							style:left="{toPct(point.estimate)}%"
						></div>
					{/if}
				</div>
				<div class="mt-2 flex justify-between text-[11px] text-dim tabular-nums" aria-hidden="true">
					<span>-$1.50</span>
					<span>$0.00 switch gate</span>
					<span>+$4.50</span>
				</div>

				<p class="mt-3 border-t border-hairline pt-3 font-sans text-xs leading-relaxed text-muted">
					{point.summary}
				</p>
			</div>
		</div>
	{/if}
</div>
