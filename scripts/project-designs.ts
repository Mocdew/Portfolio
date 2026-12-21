// Renders dual-theme (dark + light) product UI cards into static/projects/<slug>[-light].webp.
// Run with: pnpm designs
// Uses Playwright's Chromium; set PW_CHANNEL=chrome (or msedge) if needed.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { chromium } from '@playwright/test';

const root = dirname(import.meta.dirname);
const font = (pkg: string, file: string) =>
	readFileSync(join(root, `node_modules/@fontsource-variable/${pkg}/files/${file}`)).toString(
		'base64'
	);

const geistSans = font('geist', 'geist-latin-wght-normal.woff2');
const geistMono = font('geist-mono', 'geist-mono-latin-wght-normal.woff2');

type Theme = 'light' | 'dark';

function shell(theme: Theme, body: string) {
	const t =
		theme === 'light'
			? {
					canvas: '#f6f6f3',
					panel: '#ffffff',
					subtle: '#fafaf7',
					border: '#dedcd5',
					fg: '#0b0b0b',
					muted: '#52514e',
					dim: '#706e69',
					accent: '#1c5cab',
					accentSoft: 'rgba(28, 92, 171, 0.09)',
					accentBorder: 'rgba(28, 92, 171, 0.34)',
					warn: '#b45309',
					warnSoft: 'rgba(180, 83, 9, 0.09)',
					warnBorder: 'rgba(180, 83, 9, 0.32)',
					barMuted: '#d9d7d0',
					track: '#ecebe5'
				}
			: {
					canvas: '#0b0a0a',
					panel: '#121010',
					subtle: '#171414',
					border: '#2a2626',
					fg: '#eae6e6',
					muted: '#a6a0a0',
					dim: '#857e7e',
					accent: '#5b9cf5',
					accentSoft: 'rgba(91, 156, 245, 0.12)',
					accentBorder: 'rgba(91, 156, 245, 0.38)',
					warn: '#f0a944',
					warnSoft: 'rgba(240, 169, 68, 0.11)',
					warnBorder: 'rgba(240, 169, 68, 0.35)',
					barMuted: '#4a4444',
					track: '#211e1e'
				};

	return `<!doctype html>
<html><head><meta charset="utf-8"><style>
	@font-face { font-family: 'Geist'; src: url(data:font/woff2;base64,${geistSans}); font-weight: 100 900; }
	@font-face { font-family: 'Geist Mono'; src: url(data:font/woff2;base64,${geistMono}); font-weight: 100 900; }
	* { box-sizing: border-box; margin: 0; padding: 0; }
	:root {
		--canvas: ${t.canvas};
		--panel: ${t.panel};
		--subtle: ${t.subtle};
		--border: ${t.border};
		--fg: ${t.fg};
		--muted: ${t.muted};
		--dim: ${t.dim};
		--accent: ${t.accent};
		--accent-soft: ${t.accentSoft};
		--accent-border: ${t.accentBorder};
		--warn: ${t.warn};
		--warn-soft: ${t.warnSoft};
		--warn-border: ${t.warnBorder};
		--bar-muted: ${t.barMuted};
		--track: ${t.track};
	}
	body {
		width: 1200px;
		height: 640px;
		padding: 26px 28px;
		background: var(--canvas);
		color: var(--fg);
		font-family: 'Geist', -apple-system, sans-serif;
		-webkit-font-smoothing: antialiased;
		display: flex;
		flex-direction: column;
	}
	.window {
		flex: 1;
		background: var(--panel);
		border: 1px solid var(--border);
		border-radius: 10px;
		display: flex;
		flex-direction: column;
		overflow: hidden;
	}
	.topbar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 15px 22px;
		border-bottom: 1px solid var(--border);
		background: var(--subtle);
	}
	.brand { display: flex; align-items: center; gap: 12px; }
	.badge-mark {
		width: 32px; height: 32px;
		display: grid; place-items: center;
		background: var(--fg); color: var(--panel);
		font-family: 'Geist Mono', monospace;
		font-size: 13px; font-weight: 700;
		border-radius: 5px;
		box-shadow: 2px 2px 0 var(--accent);
	}
	.brand-title { font-size: 16px; font-weight: 650; letter-spacing: -0.01em; }
	.brand-sub { font-family: 'Geist Mono', monospace; font-size: 11.5px; color: var(--muted); margin-top: 1px; }
	.pills { display: flex; align-items: center; gap: 8px; }
	.pill {
		font-family: 'Geist Mono', monospace;
		font-size: 11.5px;
		padding: 4px 10px;
		border-radius: 999px;
		border: 1px solid var(--border);
		color: var(--muted);
		background: var(--panel);
	}
	.pill-accent {
		color: var(--accent);
		border-color: var(--accent-border);
		background: var(--accent-soft);
		font-weight: 600;
	}
	.pill-warn {
		color: var(--warn);
		border-color: var(--warn-border);
		background: var(--warn-soft);
		font-weight: 600;
	}
	.grid-2 {
		flex: 1;
		display: grid;
		grid-template-columns: 1fr 1.12fr;
		gap: 20px;
		padding: 22px;
	}
	.card {
		background: var(--subtle);
		border: 1px solid var(--border);
		border-radius: 8px;
		padding: 18px 20px;
		display: flex;
		flex-direction: column;
	}
	.kicker {
		font-family: 'Geist Mono', monospace;
		font-size: 11px;
		text-transform: uppercase;
		letter-spacing: 0.14em;
		color: var(--dim);
	}
	.mono { font-family: 'Geist Mono', monospace; font-variant-numeric: tabular-nums; }
	.num { font-variant-numeric: tabular-nums; }
	.row-between { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
	.big-stat { font-family: 'Geist Mono', monospace; font-size: 40px; font-weight: 650; letter-spacing: -0.03em; line-height: 1.05; }
	.divider { height: 1px; background: var(--border); margin: 14px 0; }
	.kv { display: grid; grid-template-columns: 1fr auto; gap: 8px 16px; font-size: 13.5px; }
	.kv dt { color: var(--muted); }
	.kv dd { font-family: 'Geist Mono', monospace; font-weight: 550; text-align: right; }
</style></head><body>${body}</body></html>`;
}

const designs: { slug: string; render: () => string }[] = [
	{
		slug: 'can-i-borrow',
		render: () => `
		<div class="window">
			<div class="topbar">
				<div class="brand">
					<div class="badge-mark">CB</div>
					<div>
						<div class="brand-title">Can I borrow.ai</div>
						<div class="brand-sub">Underwriter assessment &amp; adverse-action console</div>
					</div>
				</div>
				<div class="pills">
					<span class="pill">Bundle v1.4 · LightGBM + Isotonic</span>
					<span class="pill">ECE 0.0043</span>
					<span class="pill pill-accent">Protected attributes excluded</span>
				</div>
			</div>
			<div class="grid-2">
				<div class="card">
					<div class="row-between">
						<span class="kicker">Applicant #A-2048</span>
						<span class="pill pill-warn">Flag for review</span>
					</div>
					<div style="margin-top: 14px;" class="row-between">
						<div>
							<div style="font-size: 12.5px; color: var(--muted);">Calibrated default probability</div>
							<div class="big-stat" style="margin-top: 4px;">10.1%</div>
						</div>
						<div style="text-align: right;">
							<div style="font-size: 12.5px; color: var(--muted);">Cost-tuned threshold</div>
							<div class="mono" style="font-size: 20px; font-weight: 600; margin-top: 6px; color: var(--accent);">8.5%</div>
							<div style="font-size: 11.5px; color: var(--dim);">10:1 default-to-review cost</div>
						</div>
					</div>
					<div style="position: relative; height: 12px; background: var(--track); border-radius: 3px; margin-top: 16px;">
						<div style="width: 33.7%; height: 100%; background: var(--accent); border-radius: 3px;"></div>
						<div style="position: absolute; top: -5px; bottom: -5px; left: 28.3%; width: 2px; background: var(--fg);"></div>
					</div>
					<div class="row-between mono" style="font-size: 11px; color: var(--dim); margin-top: 6px;">
						<span>0%</span>
						<span>8.5% review cutoff</span>
						<span>30%</span>
					</div>
					<div class="divider"></div>
					<dl class="kv">
						<dt>Requested loan principal</dt><dd>$30,000</dd>
						<dt>Verified annual income</dt><dd>$64,000</dd>
						<dt>Existing debt-to-income</dt><dd>26.0%</dd>
						<dt>Bureau credit score</dt><dd>685</dd>
						<dt>Logistic challenger PD</dt><dd>10.4% (agrees)</dd>
					</dl>
					<div style="margin-top: auto; padding-top: 12px; font-size: 12px; color: var(--muted);">
						Held-out test calibration (51,070 loans): <strong style="color: var(--fg);">11.70% predicted vs 11.61% actual</strong>
					</div>
				</div>

				<div class="card">
					<div class="row-between">
						<span class="kicker">TreeSHAP reason codes</span>
						<span class="mono" style="font-size: 11.5px; color: var(--muted);">Monotonic constraints active</span>
					</div>
					<p style="font-size: 13px; color: var(--muted); margin-top: 6px;">
						Exact log-odds attributions mapped to plain-English underwriter &amp; applicant reasons:
					</p>
					<div style="display: flex; flex-direction: column; gap: 13px; margin-top: 18px;">
						${[
							['Debt-to-income ratio (26%)', '+3.4 pp', 68, true],
							['Loan size vs income ($30k / $64k)', '+2.2 pp', 46, true],
							['APR pricing tier (14.8%)', '+1.1 pp', 24, true],
							['Employment length (5 yrs)', '−1.6 pp', 34, false],
							['Credit score (685)', '−2.4 pp', 50, false]
						]
							.map(
								([label, val, w, up]) => `
							<div>
								<div class="row-between" style="font-size: 13px; margin-bottom: 5px;">
									<span style="font-weight: 550;">${label}</span>
									<span class="mono" style="font-weight: 600; color: ${up ? 'var(--warn)' : 'var(--accent)'};">${val}</span>
								</div>
								<div style="display: grid; grid-template-columns: 1fr 1fr; height: 9px; background: var(--track); border-radius: 3px; overflow: hidden;">
									<div style="display: flex; justify-content: flex-end; border-right: 1px solid var(--fg);">
										${!up ? `<div style="width: ${w}%; background: var(--accent); height: 100%;"></div>` : ''}
									</div>
									<div>
										${up ? `<div style="width: ${w}%; background: var(--warn); height: 100%;"></div>` : ''}
									</div>
								</div>
							</div>`
							)
							.join('')}
					</div>
					<div style="margin-top: auto; padding-top: 14px; border-top: 1px solid var(--border); display: flex; justify-content: space-between; font-size: 12px; color: var(--muted);">
						<span>What-if: $24,000 request drops risk to <strong style="color: var(--fg);">7.9%</strong></span>
						<span class="mono">93 pytest checks</span>
					</div>
				</div>
			</div>
		</div>`
	},
	{
		slug: 'lendtrial',
		render: () => `
		<div class="window">
			<div class="topbar">
				<div class="brand">
					<div class="badge-mark">LT</div>
					<div>
						<div class="brand-title">LendTrial</div>
						<div class="brand-sub">Repeat-loan policy replay &amp; randomized rollout simulator</div>
					</div>
				</div>
				<div class="pills">
					<span class="pill">Eligibility: ≥1 repaid loan · risk ≤25%</span>
					<span class="pill pill-accent">● Simulation</span>
				</div>
			</div>
			<div class="grid-2">
				<div class="card">
					<div class="row-between">
						<span class="kicker">01 · Before launch (Policy replay)</span>
						<span class="mono" style="font-size: 11.5px; color: var(--accent);">CSV audit ready ↓</span>
					</div>
					<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 14px;">
						<div style="padding: 12px; border: 1px solid var(--border); border-radius: 6px; background: var(--panel);">
							<div style="font-size: 11.5px; color: var(--muted);">Current repeat cap</div>
							<div class="mono" style="font-size: 24px; font-weight: 650; margin-top: 4px;">₦50,000</div>
						</div>
						<div style="padding: 12px; border: 1px solid var(--accent-border); border-radius: 6px; background: var(--accent-soft);">
							<div style="font-size: 11.5px; color: var(--accent); font-weight: 600;">Candidate repeat cap</div>
							<div class="mono" style="font-size: 24px; font-weight: 650; margin-top: 4px;">₦75,000</div>
						</div>
					</div>
					<div class="divider"></div>
					<div style="font-size: 12.5px; font-weight: 600; margin-bottom: 8px;">Same applications, two caps (changed offers)</div>
					<div style="display: flex; flex-direction: column; gap: 8px; font-size: 12.5px;">
						${[
							['APP-014 · 2 repaid · 11.2% risk', '₦50,000 → ₦75,000', '+₦25,000'],
							['APP-029 · 3 repaid · 8.4% risk', '₦50,000 → ₦65,000', '+₦15,000'],
							['APP-041 · 1 repaid · 18.9% risk', '₦50,000 → ₦75,000', '+₦25,000'],
							['APP-053 · 1 repaid · 29.4% risk', 'Declined under both', '₦0']
						]
							.map(
								([app, offer, delta]) => `
							<div class="row-between" style="padding: 7px 10px; background: var(--panel); border: 1px solid var(--border); border-radius: 5px;">
								<span class="mono" style="font-size: 11.5px; color: var(--muted);">${app}</span>
								<span class="mono" style="font-size: 12px;">${offer} <strong style="color: var(--accent);">${delta}</strong></span>
							</div>`
							)
							.join('')}
					</div>
					<div style="margin-top: auto; padding-top: 12px; font-size: 12px; color: var(--muted);">
						Scores: synthetic demo or imported from pinned <strong style="color: var(--fg);">Can I borrow.ai</strong> bundle
					</div>
				</div>

				<div class="card">
					<div class="row-between">
						<span class="kicker">02 · After launch (Day 54 checkpoint)</span>
						<span class="pill pill-accent">Verdict: Continue pilot</span>
					</div>
					<p style="font-size: 13px; color: var(--muted); margin-top: 6px;">
						First-payment miss counted 7 days past due date; loans inside grace window stay pending.
					</p>
					<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 16px;">
						<div style="padding: 14px; border: 1px solid var(--border); border-radius: 6px; background: var(--panel);">
							<div class="kicker">Control arm (₦50k)</div>
							<div class="big-stat" style="font-size: 32px; margin-top: 8px;">8.3%</div>
							<div style="font-size: 12px; color: var(--muted); margin-top: 4px;">First-payment miss rate</div>
							<div class="mono" style="font-size: 11.5px; color: var(--dim); margin-top: 8px;">48 evaluable · 9 pending</div>
						</div>
						<div style="padding: 14px; border: 1px solid var(--border); border-radius: 6px; background: var(--panel);">
							<div class="kicker">Candidate arm (₦75k)</div>
							<div class="big-stat" style="font-size: 32px; margin-top: 8px; color: var(--accent);">9.4%</div>
							<div style="font-size: 12px; color: var(--muted); margin-top: 4px;">First-payment miss rate</div>
							<div class="mono" style="font-size: 11.5px; color: var(--dim); margin-top: 8px;">53 evaluable · 11 pending</div>
						</div>
					</div>
					<div style="margin-top: 18px; padding: 14px; border: 1px solid var(--border); border-radius: 6px; background: var(--panel);">
						<div class="row-between" style="font-size: 13px;">
							<span style="font-weight: 600;">Observed miss-rate delta</span>
							<span class="mono" style="font-weight: 650; color: var(--accent);">+1.1 pp vs +5.0 pp pause rule</span>
						</div>
						<div style="position: relative; height: 11px; background: var(--track); border-radius: 3px; margin-top: 12px;">
							<div style="width: 22%; height: 100%; background: var(--accent); border-radius: 3px;"></div>
							<div style="position: absolute; top: -4px; bottom: -4px; left: 62.5%; width: 2px; background: var(--warn);"></div>
						</div>
						<div class="row-between mono" style="font-size: 11px; color: var(--dim); margin-top: 6px;">
							<span>0.0 pp</span>
							<span>+5.0 pp auto-pause limit</span>
							<span>+8.0 pp</span>
						</div>
					</div>
					<div style="margin-top: auto; padding-top: 12px; font-size: 12px; color: var(--muted);">
						Under repayment-stress scenario (+6.4 pp), candidate offers pause automatically on Day 54.
					</div>
				</div>
			</div>
		</div>`
	},
	{
		slug: 'recoup',
		render: () => `
		<div class="window">
			<div class="topbar">
				<div class="brand">
					<div class="badge-mark">RC</div>
					<div>
						<div class="brand-title">Recoup</div>
						<div class="brand-sub">Mixture-cure retry planner &amp; doubly-robust deployment gate</div>
					</div>
				</div>
				<div class="pills">
					<span class="pill">9,000 failed invoices · 12 merchants</span>
					<span class="pill pill-accent">Day 42 gate: SWITCH</span>
				</div>
			</div>
			<div class="grid-2">
				<div class="card">
					<div class="row-between">
						<span class="kicker">Closed-form schedule planner</span>
						<span class="mono" style="font-size: 12px; font-weight: 600; color: var(--accent);">+31% recovered</span>
					</div>
					<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 14px;">
						<div style="padding: 12px; border: 1px solid var(--border); border-radius: 6px; background: var(--panel);">
							<div style="font-size: 11.5px; color: var(--muted);">Fixed 1 / 3 / 7d ladder</div>
							<div class="mono" style="font-size: 26px; font-weight: 650; margin-top: 4px;">$12.12</div>
							<div style="font-size: 11.5px; color: var(--dim); margin-top: 2px;">per failed invoice</div>
						</div>
						<div style="padding: 12px; border: 1px solid var(--accent-border); border-radius: 6px; background: var(--accent-soft);">
							<div style="font-size: 11.5px; color: var(--accent); font-weight: 600;">Recoup full schedule</div>
							<div class="mono" style="font-size: 26px; font-weight: 650; margin-top: 4px;">$15.93</div>
							<div style="font-size: 11.5px; color: var(--muted); margin-top: 2px;">+$3.81 net gain (sim)</div>
						</div>
					</div>
					<div class="divider"></div>
					<div style="font-size: 12.5px; font-weight: 600; margin-bottom: 10px;">Tailored action by decline &amp; cure probability</div>
					<div style="display: flex; flex-direction: column; gap: 9px; font-size: 12.5px;">
						<div style="padding: 9px 11px; background: var(--panel); border: 1px solid var(--border); border-radius: 6px;">
							<div class="row-between">
								<span style="font-weight: 600;">Issuer 502 timeout</span>
								<span class="mono" style="color: var(--accent); font-size: 11.5px;">P(active) 94%</span>
							</div>
							<div class="mono" style="font-size: 11.5px; color: var(--muted); margin-top: 3px;">Plan: +4h → Day 2 → Day 6 (fast probe)</div>
						</div>
						<div style="padding: 9px 11px; background: var(--panel); border: 1px solid var(--border); border-radius: 6px;">
							<div class="row-between">
								<span style="font-weight: 600;">Pre-payday insufficient funds</span>
								<span class="mono" style="color: var(--accent); font-size: 11.5px;">P(active) 81%</span>
							</div>
							<div class="mono" style="font-size: 11.5px; color: var(--muted); margin-top: 3px;">Plan: Hold → Day 8 (30th) → Day 10 → Day 14</div>
						</div>
						<div style="padding: 9px 11px; background: var(--panel); border: 1px solid var(--border); border-radius: 6px;">
							<div class="row-between">
								<span style="font-weight: 600;">Chronic decline · 2 dead cycles</span>
								<span class="mono" style="color: var(--warn); font-size: 11.5px;">P(active) 11%</span>
							</div>
							<div class="mono" style="font-size: 11.5px; color: var(--muted); margin-top: 3px;">Plan: Stop retries · request new payment method</div>
						</div>
					</div>
				</div>

				<div class="card">
					<div class="row-between">
						<span class="kicker">45-day rollout safety gate (95% CI)</span>
						<span class="mono" style="font-size: 11.5px; color: var(--muted);">20% Thompson exploration</span>
					</div>
					<p style="font-size: 13px; color: var(--muted); margin-top: 6px;">
						Refuses to promote the planner until the entire doubly-robust 95% interval sits above $0.00:
					</p>
					<div style="display: flex; flex-direction: column; gap: 14px; margin-top: 18px;">
						${[
							['Day 0', 'HOLD', null, null, null, 'Old logs lack overlap'],
							['Day 14', 'HOLD', -0.85, 1.02, 2.9, '−$0.85 to +$2.90'],
							['Day 28', 'HOLD', -0.31, 1.44, 3.18, '−$0.31 to +$3.18'],
							['Day 35', 'HOLD', -0.06, 1.73, 3.52, '−$0.06 to +$3.52'],
							['Day 42', 'SWITCH', 0.39, 2.04, 3.79, '+$0.39 to +$3.79']
						]
							.map(([day, verdict, lo, mid, hi, label]) => {
								const pct = (v: number) => ((v - -1.5) / 6.0) * 100;
								const isSwitch = verdict === 'SWITCH';
								return `
								<div style="display: grid; grid-template-columns: 58px 66px 1fr 132px; align-items: center; gap: 10px; font-size: 12px;">
									<span class="mono" style="color: var(--muted);">${day}</span>
									<span class="mono" style="text-align: center; font-size: 11px; font-weight: 650; padding: 2px 6px; border-radius: 4px; border: 1px solid ${isSwitch ? 'var(--accent-border)' : 'var(--border)'}; background: ${isSwitch ? 'var(--accent-soft)' : 'var(--panel)'}; color: ${isSwitch ? 'var(--accent)' : 'var(--fg)'};">${verdict}</span>
									<div style="position: relative; height: 10px; background: var(--track); border-radius: 3px;">
										<div style="position: absolute; top: -4px; bottom: -4px; left: ${pct(0)}%; width: 1.5px; background: var(--fg);"></div>
										${
											lo !== null && hi !== null && mid !== null
												? `<div style="position: absolute; top: 2px; bottom: 2px; left: ${pct(lo as number)}%; width: ${pct(hi as number) - pct(lo as number)}%; background: ${isSwitch ? 'var(--accent)' : 'var(--bar-muted)'}; border-radius: 2px;"></div>
												   <div style="position: absolute; top: -1px; bottom: -1px; left: ${pct(mid as number)}%; width: 3px; background: var(--fg); border-radius: 1px;"></div>`
												: ''
										}
									</div>
									<span class="mono" style="text-align: right; font-size: 11px; color: ${isSwitch ? 'var(--accent)' : 'var(--muted)'}; font-weight: ${isSwitch ? '600' : '400'};">${label}</span>
								</div>`;
							})
							.join('')}
					</div>
					<div style="margin-top: auto; padding-top: 14px; border-top: 1px solid var(--border); display: flex; justify-content: space-between; font-size: 12px; color: var(--muted);">
						<span>Exploration cost during HOLD: <strong style="color: var(--fg);">$10.04 ± $1.24</strong> vs $9.82 ladder</span>
						<span class="mono">+20–35% in 6 worlds</span>
					</div>
				</div>
			</div>
		</div>`
	},
	{
		slug: 'credipulse',
		render: () => `
		<div class="window">
			<div class="topbar">
				<div class="brand">
					<div class="badge-mark">CP</div>
					<div>
						<div class="brand-title">CrediPulse</div>
						<div class="brand-sub">Sign-constrained WOE credit scorecard &amp; expected-loss cutoffs</div>
					</div>
				</div>
				<div class="pills">
					<span class="pill">300–850 points scale</span>
					<span class="pill">DeLong-tested vs LightGBM</span>
					<span class="pill pill-accent">Exact additive reasons</span>
				</div>
			</div>
			<div class="grid-2">
				<div class="card">
					<div class="row-between">
						<span class="kicker">Point-by-point audit trail</span>
						<span class="mono" style="font-size: 12px; color: var(--muted);">Base offset: 600 pts</span>
					</div>
					<p style="font-size: 13px; color: var(--muted); margin-top: 6px;">
						Every feature bin contributes signed points that sum arithmetically to the applicant’s score:
					</p>
					<div style="display: flex; flex-direction: column; gap: 10px; margin-top: 16px;">
						${[
							['Credit history · Paid duly to date', '+34 pts', true],
							['Savings reserve · 500 to <1,000 DM', '+26 pts', true],
							['Employment tenure · 4 to <7 years', '+14 pts', true],
							['Checking status · 0 to <200 DM', '−18 pts', false],
							['Loan duration · 30 months requested', '−24 pts', false]
						]
							.map(
								([bin, pts, pos]) => `
							<div class="row-between" style="padding: 9px 12px; background: var(--panel); border: 1px solid var(--border); border-radius: 6px; font-size: 13px;">
								<span>${bin}</span>
								<span class="mono" style="font-weight: 650; color: ${pos ? 'var(--accent)' : 'var(--warn)'};">${pts}</span>
							</div>`
							)
							.join('')}
					</div>
					<div style="margin-top: auto; padding-top: 12px; border-top: 1px solid var(--border);" class="row-between mono">
						<span style="font-size: 12px; color: var(--muted);">600 + 34 + 26 + 14 − 18 − 24</span>
						<span style="font-size: 15px; font-weight: 700;">= 632 pts</span>
					</div>
				</div>

				<div class="card">
					<div class="row-between">
						<span class="kicker">Money-fitted cutoffs (PD × EAD × LGD)</span>
						<span class="pill pill-warn">Large band: Decline</span>
					</div>
					<div style="margin-top: 14px;" class="row-between">
						<div>
							<div style="font-size: 12.5px; color: var(--muted);">Applicant score</div>
							<div class="big-stat" style="margin-top: 4px;">632</div>
						</div>
						<div style="text-align: right;">
							<div style="font-size: 12.5px; color: var(--muted);">Calibrated PD</div>
							<div class="mono" style="font-size: 22px; font-weight: 650; margin-top: 6px;">14.2%</div>
						</div>
					</div>
					<div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 16px;">
						<div style="padding: 11px 12px; border: 1px solid var(--border); border-radius: 6px; background: var(--panel);">
							<div class="kicker">Small band (≤2,500 DM)</div>
							<div class="mono" style="font-size: 15px; font-weight: 650; margin-top: 6px; color: var(--accent);">Cutoff 595 → Approve</div>
							<div style="font-size: 11.5px; color: var(--muted); margin-top: 3px;">Expected loss within margin</div>
						</div>
						<div style="padding: 11px 12px; border: 1px solid var(--warn-border); border-radius: 6px; background: var(--warn-soft);">
							<div class="kicker" style="color: var(--warn);">Large band (10,000 DM)</div>
							<div class="mono" style="font-size: 15px; font-weight: 650; margin-top: 6px; color: var(--warn);">Cutoff 635 → Decline</div>
							<div style="font-size: 11.5px; color: var(--muted); margin-top: 3px;">4× EAD requires PD ≤ 13.5%</div>
						</div>
					</div>
					<div style="margin-top: 16px; padding: 13px 14px; background: var(--panel); border: 1px solid var(--border); border-radius: 6px;">
						<div class="kicker">Auto-generated adverse-action reasons</div>
						<ol style="margin-top: 8px; padding-left: 18px; font-size: 12.5px; color: var(--muted); display: flex; flex-direction: column; gap: 5px;">
							<li><strong style="color: var(--fg);">Loan duration (−24 pts):</strong> 30-month term raises cumulative default exposure</li>
							<li><strong style="color: var(--fg);">Checking balance (−18 pts):</strong> Low average liquid buffer (0 to &lt;200 DM)</li>
						</ol>
					</div>
					<div style="margin-top: auto; padding-top: 12px; font-size: 12px; color: var(--muted);">
						Single-applicant &amp; batch CSV scoring · bootstrap 95% CIs on ROC-AUC &amp; Brier
					</div>
				</div>
			</div>
		</div>`
	},
	{
		slug: 'tax-draft-assistant',
		render: () => `
		<div class="window">
			<div class="topbar">
				<div class="brand">
					<div class="badge-mark">TX</div>
					<div>
						<div class="brand-title">Tax Draft Assistant</div>
						<div class="brand-sub">Source-traced 2026 Nigerian personal income tax verification</div>
					</div>
				</div>
				<div class="pills">
					<span class="pill">Sandboxed PyMuPDF + Tesseract</span>
					<span class="pill pill-warn">1 unconfirmed OCR value</span>
				</div>
			</div>
			<div class="grid-2">
				<div class="card">
					<div class="row-between">
						<span class="kicker">Highlighted source document</span>
						<span class="mono" style="font-size: 11.5px; color: var(--muted);">rent_receipt_2026.pdf · p.1</span>
					</div>
					<div style="margin-top: 14px; padding: 16px; background: var(--panel); border: 1px solid var(--border); border-radius: 6px; font-family: 'Geist Mono', monospace; font-size: 12.5px; line-height: 1.75;">
						<div style="color: var(--dim); font-size: 11px;">OFFICIAL RENT RECEIPT · YABA, LAGOS</div>
						<div style="margin-top: 6px;">TENANT: CHIDI OKAFOR</div>
						<div>PERIOD: JAN 2026 – DEC 2026</div>
						<div style="margin-top: 10px; padding: 8px 10px; border: 1.5px solid var(--warn); background: var(--warn-soft); border-radius: 5px;">
							<div style="font-size: 10.5px; color: var(--warn); font-weight: 650;">SOURCE SPAN #R-03 (LINKED TO LINE 03)</div>
							<div style="font-size: 15px; font-weight: 700; color: var(--fg);">ANNUAL RENT PAID: NGN 1,800,000.00</div>
						</div>
						<div style="margin-top: 10px; color: var(--muted);">LANDLORD TIN: 10492811-0001</div>
					</div>
					<div style="margin-top: auto; padding-top: 14px; font-size: 12.5px; color: var(--muted);">
						Planted <strong style="color: var(--fg);">₦800 OCR misread</strong> stays blocked until confirmed next to its highlighted source span.
					</div>
				</div>

				<div class="card">
					<div class="row-between">
						<span class="kicker">Extracted inputs &amp; versioned rules</span>
						<span class="mono" style="font-size: 11.5px; color: var(--muted);">ruleset: ng_pit_2026_v0.3</span>
					</div>
					<div style="display: flex; flex-direction: column; gap: 10px; margin-top: 14px;">
						<div style="padding: 10px 12px; background: var(--panel); border: 1px solid var(--border); border-radius: 6px;">
							<div class="row-between" style="font-size: 13px;">
								<span style="font-weight: 600;">01 · Gross annual emoluments</span>
								<span class="mono" style="font-weight: 650;">₦8,400,000</span>
							</div>
							<div class="row-between mono" style="font-size: 11px; color: var(--accent); margin-top: 4px;">
								<span>payroll_summary.pdf · span #P-01</span>
								<span>✓ Confirmed</span>
							</div>
						</div>
						<div style="padding: 10px 12px; background: var(--panel); border: 1px solid var(--border); border-radius: 6px;">
							<div class="row-between" style="font-size: 13px;">
								<span style="font-weight: 600;">02 · Statutory pension (8%)</span>
								<span class="mono" style="font-weight: 650;">−₦672,000</span>
							</div>
							<div class="row-between mono" style="font-size: 11px; color: var(--accent); margin-top: 4px;">
								<span>rule: s.20_pension · span #P-04</span>
								<span>✓ Confirmed</span>
							</div>
						</div>
						<div style="padding: 10px 12px; background: var(--warn-soft); border: 1.5px solid var(--warn-border); border-radius: 6px;">
							<div class="row-between" style="font-size: 13px;">
								<span style="font-weight: 600;">03 · Annual rent paid (OCR suggestion)</span>
								<span class="mono" style="font-weight: 700; color: var(--warn);">₦1,800,800</span>
							</div>
							<div class="row-between mono" style="font-size: 11px; color: var(--warn); margin-top: 4px;">
								<span>rent_receipt_2026.pdf · span #R-03</span>
								<span>! Verify vs ₦1,800,000</span>
							</div>
						</div>
					</div>
					<div style="margin-top: auto; padding-top: 12px; border-top: 1px solid var(--border);" class="row-between">
						<span style="font-size: 12px; color: var(--muted);">Reproducible draft · editing a value marks output stale</span>
						<span class="mono" style="font-size: 11.5px; color: var(--muted);">127 automated tests</span>
					</div>
				</div>
			</div>
		</div>`
	}
];

const defaultChannel =
	process.env.PW_CHANNEL ??
	(existsSync('/Applications/Google Chrome.app')
		? 'chrome'
		: existsSync('/Applications/Microsoft Edge.app')
			? 'msedge'
			: undefined);

const tmp = mkdtempSync(join(tmpdir(), 'portfolio-designs-'));
const browser = await chromium.launch({ channel: defaultChannel });
const context = await browser.newContext({
	viewport: { width: 1200, height: 640 },
	deviceScaleFactor: 2
});
const page = await context.newPage();

try {
	for (const { slug, render } of designs) {
		for (const theme of ['dark', 'light'] as const) {
			const pngPath = join(tmp, `${slug}-${theme}.png`);
			const outPath = join(
				root,
				`static/projects/${slug}${theme === 'light' ? '-light' : ''}.webp`
			);
			await page.setContent(shell(theme, render()), { waitUntil: 'load' });
			await page.evaluate(() => document.fonts.ready);
			await page.screenshot({ path: pngPath });
			execFileSync('cwebp', [
				'-quiet',
				'-q',
				'88',
				'-resize',
				'1200',
				'640',
				pngPath,
				'-o',
				outPath
			]);
			console.log(`wrote ${outPath}`);
		}
	}
} finally {
	await browser.close();
	rmSync(tmp, { recursive: true, force: true });
}
