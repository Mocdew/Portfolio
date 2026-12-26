'use client';

import { useState } from 'react';
import { useHydrated } from '@/lib/ui';

type AlertCase = {
	id: string;
	transfer: string;
	amount: string;
	ruleOnly: boolean;
	mlScore: number;
	typology: string;
	policyRef: string;
	evidence: string;
	fix: string;
	hash: string;
};

const cases: AlertCase[] = [
	{
		id: 'TX-40819',
		transfer: '14 accounts → Kemi O. (within 2h)',
		amount: '₦6,950,000',
		ruleOnly: false,
		mlScore: 97,
		typology: 'Fan-in structuring hub',
		policyRef: 'FATF Rec. 20 · policy/structuring_fan_in.yaml',
		evidence:
			'Each individual transfer sits under the ₦1M single-tx threshold, so static threshold rules miss it. NetworkX fan-in degree (14 senders / 120m) + LightGBM SHAP (+0.44 velocity, +0.31 new counterparties) rank it #1.',
		fix: 'Hold outbound settlement, bundle the 14 linked transfers into one STR case, and request source-of-funds KYC.',
		hash: 'sha256:9c41…e82b'
	},
	{
		id: 'TX-40824',
		transfer: 'ade_imports_ltd → "AL-NOOR TRD" (wire)',
		amount: '₦4,200,000',
		ruleOnly: false,
		mlScore: 92,
		typology: 'Fuzzy sanctions & cycle match',
		policyRef: 'FATF Rec. 6 · policy/sanctions_screening.yaml',
		evidence:
			'Exact-string rule missed transliterated alias ("AL-NOOR" vs listed "AL-NUR TRADING"). Token-sort fuzzy matcher (0.91 similarity) + 3-hop round-trip cycle flagged for compliance officer review.',
		fix: 'Freeze disbursement pending manual sanctions adjudication; log match evidence to immutable audit chain.',
		hash: 'sha256:3f08…a19d'
	},
	{
		id: 'TX-40818',
		transfer: 'Lagoon Clinic → 38 staff payroll accounts',
		amount: '₦11,400,000',
		ruleOnly: true,
		mlScore: 8,
		typology: 'False-positive batch payroll (suppressed from top queue)',
		policyRef: 'FATF Rec. 10 · policy/high_value_aggregate.yaml',
		evidence:
			'Static daily-volume rule fires on total > ₦10M, generating noisy analyst alerts every payday. LightGBM ranker down-ranks it (SHAP: −0.49 recurring 30-day payroll cadence, −0.28 verified corporate KYC).',
		fix: 'Record rule check in audit log; de-prioritise behind high-risk structural anomalies (cuts alert queue by 51%).',
		hash: 'sha256:7b2e…44c0'
	}
];

export function SentinelWalkthrough() {
	// The controls stay disabled until they work.
	const ready = useHydrated();
	const [mode, setMode] = useState<'hybrid' | 'rules'>('hybrid');
	const [selected, setSelected] = useState(cases[0]);

	return (
		<div className="rounded-xl border border-hairline bg-bg p-4 text-fg sm:p-5">
			<div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
				<div>
					<p className="font-mono text-[11px] tracking-wider text-dim uppercase">
						AML analyst triage specimen
					</p>
					<p className="mt-0.5 text-sm font-semibold text-fg">
						Rules decide · ML flags &amp; ranks with SHAP reasons
					</p>
				</div>
				<div
					className="flex rounded-full border border-hairline bg-panel p-0.5 text-xs"
					role="group"
					aria-label="Detection mode"
				>
					<button
						type="button"
						disabled={!ready}
						aria-pressed={mode === 'rules'}
						onClick={() => setMode('rules')}
						className={`rounded-full px-3 py-1 transition-colors ${mode === 'rules' ? 'bg-fg font-semibold text-bg' : 'text-muted hover:text-fg'}`}
					>
						Rules only (38%)
					</button>{' '}
					<button
						type="button"
						disabled={!ready}
						aria-pressed={mode === 'hybrid'}
						onClick={() => setMode('hybrid')}
						className={`rounded-full px-3 py-1 transition-colors ${mode === 'hybrid' ? 'bg-fg font-semibold text-bg' : 'text-muted hover:text-fg'}`}
					>
						Sentinel ML + rules (94%)
					</button>
				</div>
			</div>
			<p id="sentinel-disclosure" className="mt-2.5 text-xs leading-relaxed text-muted">
				Illustrative cases from Sentinel’s synthetic-bank design showing how graph + LightGBM
				ranking catches structured evasion while cutting false-positive alert fatigue by 51%.
			</p>
			<fieldset disabled={!ready} aria-describedby="sentinel-disclosure" className="mt-4 min-w-0">
				<legend className="mb-2 text-xs font-semibold text-fg">Inspect transaction cluster</legend>
				<div className="grid gap-2 sm:grid-cols-3">
					{cases.map((item) => (
						<label key={item.id} className="block cursor-pointer">
							<input
								type="radio"
								name="sentinel-case"
								value={item.id}
								checked={selected.id === item.id}
								onChange={() => setSelected(item)}
								className="peer sr-only"
							/>
							<span className="flex min-h-11 flex-col justify-center rounded-lg border border-hairline bg-panel px-3 py-2 text-xs text-muted peer-checked:border-fg peer-checked:font-semibold peer-checked:text-fg peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent hover:border-fg/30">
								<span className="font-mono text-[11px] text-dim">
									{item.id} · {item.amount}
								</span>{' '}
								<span className="mt-0.5 truncate">{item.typology.split(' (')[0]}</span>
							</span>
						</label>
					))}
				</div>
			</fieldset>
			<div
				className="mt-4 rounded-lg border border-hairline bg-panel p-4 text-xs"
				aria-live="polite"
			>
				<div className="flex flex-wrap items-center justify-between gap-2">
					<span className="font-semibold text-fg">{selected.transfer}</span>{' '}
					{mode === 'rules' ? (
						<span className="rounded-full border border-hairline bg-bg px-2.5 py-0.5 font-mono text-[11px] font-semibold text-fg">
							{selected.ruleOnly ? 'Static rule fired (false alarm)' : 'Missed by static threshold'}
						</span>
					) : (
						<span
							className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${selected.mlScore >= 50 ? 'bg-fg text-bg' : 'border border-hairline bg-bg text-muted'}`}
						>
							Rank score {selected.mlScore}/100 ·{' '}
							{selected.mlScore >= 50 ? 'Escalate' : 'Low priority'}
						</span>
					)}
				</div>
				<dl className="mt-3 space-y-2 border-t border-hairline pt-3 leading-relaxed">
					<div className="flex flex-wrap justify-between gap-2">
						<dt className="text-dim">Policy &amp; audit hash</dt>
						<dd className="font-mono text-fg">
							{selected.policyRef} · {selected.hash}
						</dd>
					</div>
					<div>
						<dt className="font-semibold text-fg">Reason &amp; SHAP evidence</dt>
						<dd className="mt-0.5 text-muted">{selected.evidence}</dd>
					</div>
					<div>
						<dt className="font-semibold text-fg">Suggested analyst action</dt>
						<dd className="mt-0.5 text-muted">{selected.fix}</dd>
					</div>
				</dl>
			</div>
		</div>
	);
}
