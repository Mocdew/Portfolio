<script lang="ts">
	import { onMount } from 'svelte';

	type Factor = {
		feature: string;
		bin: string;
		points: number;
		reason: string;
	};

	type Borrower = {
		id: string;
		label: string;
		factors: Factor[];
	};

	type LoanBand = {
		id: string;
		label: string;
		exposure: string;
		cutoff: number;
		expectedLossNote: string;
	};

	const baseScore = 600;

	const borrowers: Borrower[] = [
		{
			id: 'borderline',
			label: 'Borderline applicant',
			factors: [
				{
					feature: 'Checking status',
					bin: '0 to < 200 DM average balance',
					points: -18,
					reason: 'Low checking account buffer relative to monthly instalment'
				},
				{
					feature: 'Credit history',
					bin: 'Existing credits paid duly to date',
					points: 34,
					reason: 'Clean repayment history on active credit lines'
				},
				{
					feature: 'Duration',
					bin: '30-month term requested',
					points: -24,
					reason: 'Extended loan duration increases cumulative default exposure'
				},
				{
					feature: 'Savings reserve',
					bin: '500 to < 1,000 DM held',
					points: 26,
					reason: 'Moderate liquid savings reserve'
				}
			]
		},
		{
			id: 'strong',
			label: 'Seasoned saver',
			factors: [
				{
					feature: 'Checking status',
					bin: '>= 200 DM steady balance',
					points: 42,
					reason: 'Strong positive checking cashflow'
				},
				{
					feature: 'Credit history',
					bin: 'All prior credits paid back duly',
					points: 46,
					reason: 'Completed prior credit obligations without delinquency'
				},
				{
					feature: 'Duration',
					bin: '12-month short term',
					points: 28,
					reason: 'Short amortisation window limits hazard horizon'
				},
				{
					feature: 'Savings reserve',
					bin: '>= 1,000 DM reserve',
					points: 32,
					reason: 'High verified savings cushion'
				}
			]
		},
		{
			id: 'stretched',
			label: 'Thin buffer, long term',
			factors: [
				{
					feature: 'Checking status',
					bin: '< 0 DM (overdrawn)',
					points: -52,
					reason: 'Account currently overdrawn at application'
				},
				{
					feature: 'Credit history',
					bin: 'Delay in paying off in the past',
					points: -38,
					reason: 'Prior repayment delinquency recorded on bureau file'
				},
				{
					feature: 'Duration',
					bin: '48-month extended term',
					points: -41,
					reason: 'Long 48-month duration substantially raises expected loss'
				},
				{
					feature: 'Savings reserve',
					bin: '< 100 DM reserve',
					points: -22,
					reason: 'Minimal savings buffer for income shocks'
				}
			]
		}
	];

	const bands: LoanBand[] = [
		{
			id: 'small',
			label: 'Small ticket (2,500 DM)',
			exposure: 'EAD 2,500 DM · LGD 45%',
			cutoff: 595,
			expectedLossNote:
				'Smaller principal tolerates higher PD before P(default) × EAD × LGD exceeds margin.'
		},
		{
			id: 'large',
			label: 'Large ticket (10,000 DM)',
			exposure: 'EAD 10,000 DM · LGD 45%',
			cutoff: 635,
			expectedLossNote: '4× exposure raises the money-optimal cutoff from 595 to 635 pts.'
		}
	];

	let ready = $state(false);
	let borrower = $state<Borrower>(borrowers[0]);
	let band = $state<LoanBand>(bands[0]);

	const delta = $derived(borrower.factors.reduce((sum, f) => sum + f.points, 0));
	const score = $derived(Math.min(850, Math.max(300, baseScore + delta)));
	const approved = $derived(score >= band.cutoff);
	const adverseReasons = $derived(
		[...borrower.factors].filter((f) => f.points < 0).sort((a, b) => a.points - b.points)
	);
	const scorePct = $derived(((score - 300) / (850 - 300)) * 100);
	const cutoffPct = $derived(((band.cutoff - 300) / (850 - 300)) * 100);

	onMount(() => {
		ready = true;
	});
</script>

<div class="rounded-md border border-hairline bg-bg p-4">
	<div class="flex flex-wrap items-baseline justify-between gap-2">
		<p class="text-[11px] tracking-[0.2em] text-dim uppercase">Scorecard UI specimen</p>
		<span class="text-xs text-muted tabular-nums">Base score: {baseScore} pts</span>
	</div>
	<p id="credipulse-disclosure" class="mt-1 font-sans text-xs text-muted">
		Illustrative WOE point breakdown showing how additive points sum directly to the score and
		double as adverse-action reason codes against money-based cutoffs.
	</p>

	<div class="mt-4 grid gap-3 sm:grid-cols-2">
		<fieldset disabled={!ready} aria-describedby="credipulse-disclosure" class="min-w-0">
			<legend class="mb-1.5 text-xs font-semibold text-fg">Sample applicant</legend>
			<div class="flex flex-wrap gap-1.5">
				{#each borrowers as item (item.id)}
					<label class="cursor-pointer">
						<input
							type="radio"
							name="credipulse-borrower"
							value={item.id}
							checked={borrower.id === item.id}
							onchange={() => (borrower = item)}
							class="peer sr-only"
						/>
						<span
							class="inline-block rounded border border-hairline bg-panel px-2.5 py-1 text-xs text-muted peer-checked:border-accent peer-checked:bg-accent/5 peer-checked:font-semibold peer-checked:text-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent hover:border-muted"
						>
							{item.label}
						</span>
					</label>
				{/each}
			</div>
		</fieldset>

		<fieldset disabled={!ready} class="min-w-0">
			<legend class="mb-1.5 text-xs font-semibold text-fg">Loan-size band (money cutoff)</legend>
			<div class="flex flex-wrap gap-1.5">
				{#each bands as item (item.id)}
					<label class="cursor-pointer">
						<input
							type="radio"
							name="credipulse-band"
							value={item.id}
							checked={band.id === item.id}
							onchange={() => (band = item)}
							class="peer sr-only"
						/>
						<span
							class="inline-block rounded border border-hairline bg-panel px-2.5 py-1 text-xs text-muted peer-checked:border-accent peer-checked:bg-accent/5 peer-checked:font-semibold peer-checked:text-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent hover:border-muted"
						>
							{item.label}
						</span>
					</label>
				{/each}
			</div>
		</fieldset>
	</div>

	<div class="mt-4 grid gap-4 sm:grid-cols-[1.15fr_1fr]" aria-live="polite">
		<div class="min-w-0 rounded border border-hairline bg-panel p-3.5">
			<p class="text-xs font-semibold text-fg">Additive WOE point contributions</p>
			<ul class="mt-2.5 space-y-2 text-xs">
				{#each borrower.factors as f (f.feature)}
					<li class="border-b border-hairline/70 pb-2 last:border-b-0 last:pb-0">
						<div class="flex items-baseline justify-between gap-2">
							<span class="font-semibold text-fg">{f.feature}</span>
							<span class="font-semibold tabular-nums {f.points >= 0 ? 'text-accent' : 'text-fg'}">
								{f.points >= 0 ? `+${f.points}` : f.points} pts
							</span>
						</div>
						<p class="mt-0.5 font-sans text-muted">{f.bin}</p>
					</li>
				{/each}
			</ul>
			<p class="mt-2.5 border-t border-hairline pt-2 text-[11px] text-dim tabular-nums">
				{baseScore} base {delta >= 0 ? `+ ${delta}` : `− ${Math.abs(delta)}`} = {score} pts
			</p>
		</div>

		<div class="min-w-0 rounded border border-hairline bg-panel p-3.5">
			<div class="flex flex-wrap items-baseline justify-between gap-2">
				<span class="text-xs text-muted">Final score</span>
				<span
					class="rounded border px-2 py-0.5 text-xs font-semibold {approved
						? 'border-accent bg-accent/5 text-accent'
						: 'border-fg text-fg'}"
				>
					{approved ? 'Approve' : 'Decline'}
				</span>
			</div>
			<div class="mt-1 flex items-baseline gap-2">
				<span class="text-3xl font-semibold text-fg tabular-nums">{score}</span>
				<span class="text-xs text-muted tabular-nums">/ cutoff {band.cutoff}</span>
			</div>

			<div class="relative mt-3 h-2 rounded-sm bg-hairline" aria-hidden="true">
				<div class="h-full rounded-sm bg-accent" style:width="{scorePct}%"></div>
				<div class="absolute -inset-y-1 w-px bg-fg" style:left="{cutoffPct}%"></div>
			</div>
			<div class="mt-1.5 flex justify-between text-[11px] text-dim tabular-nums" aria-hidden="true">
				<span>300</span>
				<span>Cutoff {band.cutoff}</span>
				<span>850</span>
			</div>
			<p class="mt-2 font-sans text-xs text-muted">{band.expectedLossNote}</p>

			{#if adverseReasons.length}
				<div class="mt-3 border-t border-hairline pt-2.5">
					<p class="text-xs font-semibold text-fg">
						{approved ? 'Negative point drags' : 'Adverse-action reason codes'}
					</p>
					<ul class="mt-1.5 space-y-1 font-sans text-xs text-muted">
						{#each adverseReasons as r (r.feature)}
							<li>
								<span class="font-mono text-fg tabular-nums">({r.points})</span>
								{r.reason}
							</li>
						{/each}
					</ul>
				</div>
			{/if}
		</div>
	</div>
</div>
