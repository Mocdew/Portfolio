<script lang="ts">
	import { playOnView } from '$lib/motion/reveal';

	// A small moving picture of what each featured project does, played once when it scrolls into
	// view. Every one is labelled as an example: the figures are illustrative, not results. The
	// Can I borrow.ai one uses the "near the threshold" sample applicant from the case study.
	let { slug }: { slug: string } = $props();

	const sentinelRows = [
		{ id: 'TX-40817', who: 'Ade Stores → supplier', amount: '₦184,000' },
		{ id: 'TX-40818', who: 'Payroll → 38 staff', amount: '₦2,410,000' },
		{ id: 'TX-40819', who: '14 accounts → Kemi O.', amount: '₦6,950,000', flag: true },
		{ id: 'TX-40820', who: 'Chidi E. → electricity', amount: '₦21,500' }
	];
</script>

{#snippet label(text: string)}
	<p class="mb-3 flex items-center justify-between text-[0.7rem] text-dim">
		<span>{text}</span><span class="rounded-full border border-hairline px-2 py-px">example</span>
	</p>
{/snippet}

<div
	class="pv relative overflow-hidden rounded-xl border border-hairline bg-bg p-4 text-fg sm:p-5"
	aria-hidden="true"
	use:playOnView
>
	{#if slug === 'can-i-borrow'}
		{@render label('Sample applicant · $25,000 loan')}
		<div class="grid grid-cols-2 gap-2 text-xs">
			<div class="a rounded-lg bg-panel px-3 py-2" style="--d:100ms">
				<span class="text-dim">Credit score</span>
				<strong class="block text-base font-semibold tabular-nums">677</strong>
			</div>
			<div class="a rounded-lg bg-panel px-3 py-2" style="--d:200ms">
				<span class="text-dim">Debt-to-income</span>
				<strong class="block text-base font-semibold tabular-nums">29%</strong>
			</div>
		</div>
		<div class="mt-4">
			<div class="flex items-baseline justify-between text-xs">
				<span class="text-muted">Chance of default</span>
				<strong class="a text-sm font-semibold tabular-nums" style="--d:1100ms">9.4%</strong>
			</div>
			<div class="relative mt-1.5 h-2 rounded-full bg-panel">
				<div class="g h-full rounded-full bg-accent" style="width:56%;--d:350ms"></div>
				<!-- Review threshold at 8.5% on a 0–17% scale. -->
				<div class="absolute -top-1 bottom-[-0.25rem] w-px bg-fg" style="left:50%"></div>
			</div>
			<p class="mt-1 text-right text-[0.68rem] text-dim" style="padding-right:calc(50% - 3rem)">
				review line 8.5%
			</p>
		</div>
		<div class="mt-3 flex flex-wrap items-center gap-2 text-xs">
			<span
				class="p inline-flex items-center gap-1.5 rounded-full bg-fg px-2.5 py-1 font-semibold text-bg"
				style="--d:1300ms"><span class="h-1.5 w-1.5 rounded-full bg-bg"></span>Flag for review</span
			>
			<span class="a text-muted" style="--d:1550ms">Debt takes 29% of income</span>
		</div>
	{:else if slug === 'recoup'}
		{@render label('Retrying one failed payment')}
		{#each [{ name: 'Fixed rule', tries: [1, 3, 7], paid: null }, { name: 'Recoup', tries: [5], paid: 5 }] as row, r (row.name)}
			<div class="flex items-center gap-3 {r ? 'mt-5' : ''}">
				<span class="w-16 shrink-0 text-xs {r ? 'font-semibold text-fg' : 'text-muted'}"
					>{row.name}</span
				>
				<div class="relative h-7 flex-1">
					<div class="g absolute top-1/2 h-px w-full bg-hairline" style="--d:{r * 600}ms"></div>
					{#each row.tries as day, i (day)}
						{@const ok = row.paid === day}
						<span
							class="p absolute top-1/2 flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[0.65rem] font-bold {ok
								? 'bg-accent text-bg'
								: 'border border-hairline bg-bg text-dim'}"
							style="left:{(day / 10) * 100}%;--d:{r * 900 + 250 + i * 280}ms"
							>{ok ? '✓' : '✕'}</span
						>
					{/each}
				</div>
			</div>
		{/each}
		<div class="mt-2 flex justify-between pl-[4.75rem] text-[0.65rem] text-dim tabular-nums">
			<span>day 0</span><span>day 5</span><span>day 10</span>
		</div>
		<p class="a mt-3 text-xs text-muted" style="--d:1700ms">
			<strong class="font-semibold text-fg">Paid on day 5</strong>, after payday, with one try
			instead of three misses.
		</p>
	{:else if slug === 'sentinel'}
		{@render label('Scanning today’s transfers')}
		<ul class="space-y-1 text-xs">
			{#each sentinelRows as row, i (row.id)}
				<li
					class="a relative flex items-center gap-3 rounded-lg px-2.5 py-1.5 {row.flag
						? 'flag'
						: ''}"
					style="--d:{150 + i * 140}ms"
				>
					<span class="min-w-0 flex-1 truncate text-muted">{row.who}</span>
					<span class="font-medium tabular-nums">{row.amount}</span>
				</li>
			{/each}
		</ul>
		<div
			class="p mt-3 rounded-lg border border-fg/15 bg-panel px-3 py-2 text-xs"
			style="--d:1350ms"
		>
			<p class="font-semibold">Fan-in hub · TX-40819</p>
			<p class="mt-0.5 text-muted">14 accounts paid one person within 2 hours.</p>
			<p class="mt-1.5 flex gap-2 text-[0.68rem] text-dim">
				<span class="rounded-full border border-hairline px-2">reason</span>
				<span class="rounded-full border border-hairline px-2">evidence</span>
				<span class="rounded-full border border-hairline px-2">fix</span>
			</p>
		</div>
	{:else if slug === 'paytrace'}
		{@render label('Where is payment TX-9921?')}
		<div class="relative grid grid-cols-3 gap-2 text-center text-xs">
			<div class="absolute top-5 right-[16%] left-[16%] h-px bg-hairline"></div>
			<div class="g absolute top-5 left-[16%] h-px bg-accent" style="width:68%;--d:400ms"></div>
			<span
				class="t absolute top-5 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
			></span>
			{#each [{ name: 'Customer', note: 'sent ₦45,000' }, { name: 'Paystack', note: 'ref mangled' }, { name: 'Shop’s bank', note: 'arrived' }] as node, i (node.name)}
				<div class="relative">
					<span
						class="p mx-auto flex h-10 w-10 items-center justify-center rounded-full border border-hairline bg-bg text-[0.7rem] font-semibold"
						style="--d:{i * 450}ms">{node.name.slice(0, 2)}</span
					>
					<p class="mt-2 font-medium">{node.name}</p>
					<p class="a text-[0.68rem] text-dim" style="--d:{500 + i * 450}ms">{node.note}</p>
				</div>
			{/each}
		</div>
		<div class="p mt-4 rounded-lg bg-panel px-3 py-2 text-xs" style="--d:1600ms">
			<p class="font-semibold">Found it: settled, one day late.</p>
			<p class="mt-0.5 text-muted">Matched by amount, name and timing. Next step drafted.</p>
		</div>
	{:else if slug === 'lendtrial'}
		{@render label('Loan cap ₦50k → ₦75k')}
		<div class="space-y-2.5 text-xs">
			{#each [{ name: 'Current ₦50k', funded: 62, missed: 28 }, { name: 'Candidate ₦75k', funded: 78, missed: 36 }] as row, i (row.name)}
				<div>
					<p class="mb-1 {i ? 'font-semibold' : 'text-muted'}">{row.name}</p>
					<div class="flex items-center gap-2">
						<div class="h-2 flex-1 rounded-full bg-panel">
							<div
								class="g h-full rounded-full {i ? 'bg-accent' : 'bg-dim'}"
								style="width:{row.funded}%;--d:{200 + i * 250}ms"
							></div>
						</div>
						<span class="w-14 text-right text-[0.65rem] text-dim">funded</span>
					</div>
				</div>
			{/each}
		</div>
		<svg viewBox="0 0 300 70" class="mt-3 h-[70px] w-full overflow-visible" fill="none">
			<line x1="0" x2="300" y1="16" y2="16" class="stroke-fg" stroke-dasharray="4 4" />
			<text x="300" y="10" text-anchor="end" class="fill-dim text-[9px]">pause line</text>
			<path
				class="dr stroke-accent"
				pathLength="1"
				stroke-width="2.5"
				stroke-linecap="round"
				d="M0 58 C 40 54, 70 50, 100 46 S 160 40, 200 38 S 260 34, 300 33"
				style="--d:900ms"
			/>
		</svg>
		<p class="a mt-1 text-xs text-muted" style="--d:2100ms">
			<strong class="font-semibold text-fg">Misses stay under the line</strong>, so the pilot keeps
			running.
		</p>
	{/if}
</div>

<style>
	.pv {
		--ease: cubic-bezier(0.16, 1, 0.3, 1);
	}
	/* Held at the start until the preview is in view. */
	:global(.armed:not(.play)) .a,
	:global(.armed:not(.play)) .p {
		opacity: 0;
	}
	:global(.armed:not(.play)) .g {
		transform: scaleX(0);
	}
	:global(.armed:not(.play)) .dr {
		stroke-dashoffset: 1;
	}
	.g {
		transform-origin: left center;
	}
	.dr {
		stroke-dasharray: 1;
	}
	:global(.play) .a {
		animation: rise 700ms var(--ease) var(--d, 0ms) both;
	}
	:global(.play) .p {
		animation: pop 600ms var(--ease) var(--d, 0ms) both;
	}
	:global(.play) .g {
		animation: grow 1100ms var(--ease) var(--d, 0ms) both;
	}
	:global(.play) .dr {
		animation: draw 1400ms var(--ease) var(--d, 0ms) both;
	}
	/* The PayTrace dot runs along the line once, then rests on the bank. */
	.t {
		left: 84%;
	}
	:global(.play) .t {
		animation: travel 1300ms var(--ease) 400ms both;
	}
	/* The flagged Sentinel row lights up after the scan passes it. */
	.flag {
		background: var(--color-panel);
		outline: 1px solid color-mix(in srgb, var(--color-fg) 20%, transparent);
	}
	:global(.play) .flag {
		animation:
			rise 700ms var(--ease) var(--d, 0ms) both,
			flag 500ms ease-out 1100ms both;
	}
	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(6px);
		}
	}
	@keyframes pop {
		from {
			opacity: 0;
			transform: scale(0.85);
		}
	}
	@keyframes grow {
		from {
			transform: scaleX(0);
		}
	}
	@keyframes draw {
		from {
			stroke-dashoffset: 1;
		}
		to {
			stroke-dashoffset: 0;
		}
	}
	@keyframes travel {
		from {
			left: 16%;
		}
	}
	@keyframes flag {
		from {
			background: transparent;
			outline-color: transparent;
		}
	}
</style>
