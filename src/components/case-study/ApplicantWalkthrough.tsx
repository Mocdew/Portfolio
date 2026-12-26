'use client';

import { useState } from 'react';
import { applicants, loanAmounts, reviewThreshold } from '@/lib/data/applicant-walkthrough';
import { useHydrated } from '@/lib/ui';

type Applicant = (typeof applicants)[number];
const dollars = new Intl.NumberFormat('en-US', {
	style: 'currency',
	currency: 'USD',
	maximumFractionDigits: 0
});
const scaleMax = 30;

export function ApplicantWalkthrough() {
	// The controls stay disabled until they work.
	const ready = useHydrated();
	const [applicant, setApplicant] = useState<Applicant>(applicants[1]);
	const [amountIndex, setAmountIndex] = useState(loanAmounts.indexOf(applicants[1].originalAmount));
	const originalIndex = loanAmounts.indexOf(applicant.originalAmount);
	const loanAmount = loanAmounts[amountIndex];
	const risk = applicant.risk[amountIndex];
	const originalRisk = applicant.risk[originalIndex];
	const difference = risk - originalRisk;
	const flagged = risk >= reviewThreshold;

	function selectApplicant(next: Applicant) {
		setApplicant(next);
		setAmountIndex(loanAmounts.indexOf(next.originalAmount));
	}

	return (
		<div className="rounded-md border border-hairline bg-panel p-4 sm:p-6">
			<div className="mb-6 max-w-prose">
				<p className="text-sm text-fg">Choose an applicant, then change only the loan amount.</p>
				<p id="sample-disclosure" className="mt-2 text-xs text-muted">
					This walkthrough uses fictional applicants and hand-authored risk estimates to show how
					the scoring interface works.
				</p>
			</div>
			<fieldset disabled={!ready} aria-describedby="sample-disclosure" className="min-w-0">
				<legend className="mb-2 text-xs font-semibold text-fg">Sample applicant</legend>
				<div className="grid gap-2 sm:grid-cols-3">
					{applicants.map((profile) => (
						<label key={profile.id} className="block cursor-pointer">
							<input
								type="radio"
								name="sample-applicant"
								value={profile.id}
								checked={applicant.id === profile.id}
								onChange={() => selectApplicant(profile)}
								className="peer sr-only"
							/>
							<span className="flex min-h-11 items-center justify-center rounded-lg border border-hairline px-3 py-2 text-center text-xs text-muted peer-checked:border-accent peer-checked:bg-accent/5 peer-checked:font-semibold peer-checked:text-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent hover:border-muted">
								{profile.label}
							</span>
						</label>
					))}
				</div>
			</fieldset>
			<div className="mt-6 grid gap-5 sm:grid-cols-2">
				<div className="min-w-0">
					<dl className="grid grid-cols-[1fr_auto] gap-x-3 gap-y-2 font-sans text-sm">
						<dt className="text-muted">Annual income</dt>
						<dd className="text-right text-fg tabular-nums">{dollars.format(applicant.income)}</dd>
						<dt className="text-muted">Credit score</dt>
						<dd className="text-right text-fg tabular-nums">{applicant.creditScore}</dd>
						<dt className="text-muted">Existing debt-to-income</dt>
						<dd className="text-right text-fg tabular-nums">{applicant.debtToIncome}%</dd>
					</dl>
					<div className="mt-6 border-t border-hairline pt-4">
						<div className="flex flex-wrap items-baseline justify-between gap-x-2">
							<label htmlFor="sample-loan-amount" className="text-xs font-semibold text-fg">
								Loan amount
							</label>
							<span className="text-sm text-fg tabular-nums">{dollars.format(loanAmount)}</span>
						</div>
						<input
							id="sample-loan-amount"
							type="range"
							min="0"
							max={loanAmounts.length - 1}
							step="1"
							value={amountIndex}
							disabled={!ready}
							aria-valuetext={dollars.format(loanAmount)}
							aria-describedby="sample-original-amount"
							onChange={(event) => setAmountIndex(event.currentTarget.valueAsNumber)}
							className="block h-9 w-full cursor-pointer accent-accent"
						/>
						<div className="flex justify-between text-xs text-dim tabular-nums" aria-hidden="true">
							<span>{dollars.format(loanAmounts[0])}</span>{' '}
							<span>{dollars.format(loanAmounts[loanAmounts.length - 1])}</span>
						</div>
						<p id="sample-original-amount" className="mt-2 text-xs text-muted">
							Original request: {dollars.format(applicant.originalAmount)}
						</p>
					</div>
				</div>
				<div className="min-w-0 rounded-lg border border-hairline bg-bg p-4">
					<div aria-live="polite" aria-atomic="true">
						<p className="text-xs font-semibold text-muted">Example default risk</p>
						<div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
							<span className="text-3xl leading-none font-semibold text-fg tabular-nums">
								{risk.toFixed(1)}%
							</span>{' '}
							<span className={`text-xs font-semibold ${flagged ? 'text-accent' : 'text-muted'}`}>
								{flagged ? 'Flag for review' : 'Below review threshold'}
							</span>
						</div>
						<p className="mt-2 text-xs text-muted">
							{amountIndex === originalIndex ? (
								<>At the original loan amount.</>
							) : (
								<>
									{Math.abs(difference).toFixed(1)} percentage points{' '}
									{difference > 0 ? 'higher' : 'lower'} than the original request (
									{originalRisk.toFixed(1)}%).
								</>
							)}
						</p>
					</div>
					<div className="relative mt-3 h-2 rounded-sm bg-hairline" aria-hidden="true">
						<div
							className="h-full rounded-sm bg-accent"
							style={{ width: `${(risk / scaleMax) * 100}%` }}
						/>
						<div
							className="absolute -inset-y-1 w-px bg-fg"
							style={{ left: `${(reviewThreshold / scaleMax) * 100}%` }}
						/>
					</div>
					<div
						className="mt-2 flex justify-between text-xs text-dim tabular-nums"
						aria-hidden="true"
					>
						<span>0%</span> <span>{scaleMax}%</span>
					</div>
					<p className="mt-1 text-xs text-muted">Reference review threshold: {reviewThreshold}%</p>
					<div className="mt-4 border-t border-hairline pt-3">
						<p className="text-xs font-semibold text-fg">What drives the example</p>
						<ul className="mt-2 list-disc space-y-1 pl-4 text-xs">
							{applicant.factors.map((factor) => (
								<li key={factor}>{factor}</li>
							))}
							<li>A larger request raises the monthly payment for the same income.</li>
						</ul>
					</div>
				</div>
			</div>
		</div>
	);
}
