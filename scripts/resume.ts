// Renders public/Olumide_Erinfolami_Resume.pdf, the one-page résumé the web CV links to.
// Edit the copy below, then run:  pnpm resume
// Name, contact details, the job title, dates and project links come from src/lib/data/, so they
// stay in step with the site. Copy strings are HTML: use <b> for emphasis and &amp; for "&".
// Uses Playwright's Chromium; set PW_CHANNEL=chrome (or msedge) to use an installed browser.
// Stops with an error, and writes nothing, if the résumé no longer fits on one page.
import { writeFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { projects } from '../src/lib/data/projects.ts';
import { education, experience, site } from '../src/lib/data/site.ts';

const out = process.argv[2] ?? 'public/Olumide_Erinfolami_Resume.pdf';

const summary =
	'Machine Learning Engineer focused on fintech and tabular ML: credit risk, payments, financial crime and forecasting. I build calibrated models tied to cost-based decisions, explain every prediction, and ship them as tested software.';

const skills = [
	[
		'Languages',
		'Proficient: Python, SQL &nbsp;•&nbsp; Experience: TypeScript, JavaScript, HTML/CSS'
	],
	[
		'Tech Stack',
		'scikit-learn, LightGBM, XGBoost, CatBoost, Optuna, SHAP, PyTorch, statsmodels, arch, SciPy, NetworkX, pandas, Flask, FastAPI, React, SvelteKit, SQLite, Streamlit, pytest, GitHub Actions (CI), Docker, Claude API'
	]
];

const job = {
	...experience[0],
	bullets: [
		`Built <b><a href="${site.url}/projects/recoup">Recoup</a></b> (<a href="https://recoup-zeta-ten.vercel.app/">Demo</a>), a failed-payment recovery system that decides when to retry a failed subscription payment, how many times, and when to ask for a new card, replacing the fixed “retry after 1, 3 and 7 days” rule.`,
		'Modeled each customer’s chance of paying at each retry time with a hierarchical mixture-cure hazard model in Python and SciPy, sharing strength across merchants so small businesses with little history still get good estimates.',
		'In simulation, recovered <b>31% more revenue per failed payment</b> than the fixed rule ($15.93 vs. $12.12), with gains of 20–35% across six stress-test scenarios and +19% for small merchants.',
		'Wrote an exact planner that values every retry schedule in closed form, logged Thompson-sampling exploration for doubly-robust off-policy evaluation, and shipped an ops CLI, a FastAPI + React console and a rollout safety gate.'
	]
};

/** `slug` picks the project in projects.ts whose demo and GitHub links the entry shows. */
const projectEntries = [
	{
		slug: 'paytrace',
		title: 'PayTrace: AI Payment Investigation Agent',
		stack: 'scikit-learn, FastAPI, Claude API, pytest',
		bullets: [
			'Built an agent that traces a payment across a Nigerian shop’s bank, Paystack and OPay records, explains where the money is and whether it is really late, and drafts the next step; Claude only writes up the report.',
			'A self-trained logistic-regression matcher linked <b>3,965 of 3,968 simulated payments with no wrong links</b>; payment checks caught 25 of 26 fake receipts and stopped all 17 bad supplier payments.'
		]
	},
	{
		slug: 'sentinel',
		title: 'Sentinel: AML Compliance Engine',
		stack: 'LightGBM, Isolation Forest, NetworkX, SHAP, Streamlit',
		bullets: [
			'Checks a bank’s records against 12 FATF-based policies with a reason for every finding; ML only flags and ranks, via anomaly detection, payment-network patterns, fuzzy sanctions-name matching and a LightGBM ranker.',
			'On held-out synthetic data, adding ML to the rules raised recall on suspicious customers from <b>38% to 94% with 51% fewer alerts</b>; models need an approved model card, and every run goes into a hashed audit log.'
		]
	},
	{
		slug: 'can-i-borrow',
		title: 'Can I borrow.ai: Loan Default Risk Engine',
		stack: 'LightGBM, scikit-learn, SHAP, Flask, pytest',
		bullets: [
			'Built an end-to-end default-risk system on 255K consumer loans: calibrated logistic regression and LightGBM, versioned models with model cards, and a Flask API with SHAP reason codes, fairness checks and 93 tests.',
			'Reached <b>ROC-AUC 0.76</b> on 51K unseen loans with well-calibrated risk estimates (ECE 0.004; predicted default rate 11.70% vs. actual 11.61%); a cost-tuned approval threshold <b>catches 80% of defaults</b>.'
		]
	},
	{
		slug: 'credipulse',
		title: 'CrediPulse: Explainable Credit Scoring Platform',
		stack: 'WOE scorecard, LightGBM, Optuna, SHAP, Flask',
		bullets: [
			'Built a sign-constrained WOE scorecard whose points sum exactly to the score, so they double as reason codes; set cutoffs in money (PD × EAD × LGD) and DeLong-tested it against a LightGBM challenger (<b>ROC-AUC 0.81</b>).'
		]
	},
	{
		slug: 'lendtrial',
		title: 'LendTrial: Credit Policy Replay &amp; Pilot Monitor',
		stack: 'TypeScript, SvelteKit, SQLite, Python',
		bullets: [
			'Replays repeat-loan cap changes on historical snapshots (with pinned <i>Can I borrow.ai</i> scores and CSV audit exports), assigns live borrowers across policy arms, and tracks first-payment misses with pause guardrails.'
		]
	},
	{
		slug: 'naira-volatility',
		title: 'Financial Time-Series Forecasting: FX, Oil &amp; Inflation',
		stack: 'arch, statsmodels, LightGBM, PyTorch',
		bullets: [
			'Modeled 66 years of naira–dollar volatility with GARCH-family and Markov-switching models; policy-regime dummies cut GJR-GARCH persistence from 1.00 to 0.86, and its 1-day VaR passes Kupiec and Christoffersen tests.',
			'Forecast 39 years of Brent crude volatility with gradient boosting on lag features (<b>4.6% error vs. 60%</b> for GARCH(1,1)); benchmarked ARIMA, SARIMA, LightGBM and LSTM on US CPI and GRU/LSTM on EUR/USD.'
		]
	}
];

const extracurricular = [
	'<b>DSN Bootcamp Qualification Hackathon 2026, placed 27th:</b> a store-ratio model beat three tuned boosting models.',
	'<b>Open source:</b> <a href="https://github.com/Mocdew/ai-clipper">Clipsmith</a>, a Claude Code plugin that cuts long videos into captioned clips (Whisper, OpenCV, LLMs).'
];

// ---------------------------------------------------------------------------------------------

const escape = (s: string) =>
	s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');
const link = (href: string, text = bare(href)) => `<a href="${escape(href)}">${escape(text)}</a>`;
const list = (items: string[]) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;

const projectLinks = (slug: string) => {
	const p = projects.find((p) => p.slug === slug);
	if (!p) throw new Error(`No project "${slug}" in src/lib/data/projects.ts`);
	return [
		p.links.demo && link(p.links.demo, 'Demo'),
		p.links.github && link(p.links.github, 'GitHub')
	]
		.filter(Boolean)
		.join(' | ');
};

// The site writes numbers as +234 806 954 1757; the résumé uses the local form, 08069541757.
const phones = site.phones.map((p) => p.replace(/^\+234\s*/, '0').replaceAll(' ', '')).join(' / ');

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>${escape(site.name)} Resume</title><style>
	@page { size: Letter; margin: 0.448in 0.552in; }
	* { box-sizing: border-box; margin: 0; padding: 0; }
	html { font: 9.8pt/1.19 Arial, Helvetica, sans-serif; color: #1a1a1a; }
	a { color: #1155cc; }
	header { display: grid; grid-template-columns: 1fr 1fr 1fr; column-gap: 28px; margin-bottom: 7px; }
	header ul { list-style: none; padding: 0; font-size: 0.97em; font-weight: bold; line-height: 1.25; }
	header li + li { margin-top: 2px; }
	header ul:last-child { text-align: right; }
	h1 { font-size: 22pt; line-height: 1.2; color: #1f3864; text-align: center; }
	.role { margin-top: 2px; font-size: 12pt; line-height: 1.2; color: #555; text-align: center; }
	h2 {
		margin: 5.5px 0 2.5px; padding-bottom: 2px; border-bottom: 1px solid #8fa4c8;
		font-size: 1.07em; letter-spacing: 0.06em; text-transform: uppercase; color: #1f3864;
	}
	.summary { text-align: justify; }
	dl { display: grid; grid-template-columns: 86px 1fr; row-gap: 3px; }
	dt { font-weight: bold; color: #1f3864; }
	.item { margin-top: 4.5px; }
	.item + .item { margin-top: 5px; }
	.row { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
	.row > :last-child { white-space: nowrap; color: #333; }
	.row a { color: #333; }
	h3 { display: inline; font-size: 1em; }
	.nowrap { white-space: nowrap; }
	.stack, .sub { font-style: italic; color: #555; }
	ul { margin-top: 2px; padding-left: 16px; }
	li { margin: 1.3px 0; }
</style></head><body>
<header>
	<ul>
		<li>${escape(site.location)}</li>
		<li>${escape(phones)}</li>
		<li>${link(`mailto:${site.email}`, site.email)}</li>
	</ul>
	<div><h1>${escape(site.name)}</h1><p class="role">${escape(site.role)}</p></div>
	<ul>
		<li>${link(site.url)}</li>
		<li>${link(site.socials.github)}</li>
		<li>${link(site.socials.linkedin).replace(/-(\w+-\w+)</, '-<span class="nowrap">$1</span><')}</li>
	</ul>
</header>
<p class="summary">${summary}</p>
<section><h2>Technical Skills</h2><dl>${skills.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl></section>
<section><h2>Experience</h2><div class="item">
	<div class="row"><span><b>${escape(job.role)}</b>, ${escape(job.org)} <span class="sub">&nbsp;·&nbsp; ${escape(job.where)}</span></span><span>${escape(job.dates)}</span></div>
	${list(job.bullets)}
</div></section>
<section><h2>Projects</h2>${projectEntries
	.map(
		(p) => `<div class="item">
	<div class="row"><span><h3>${p.title}</h3> &nbsp;|&nbsp; <span class="stack">${p.stack}</span></span><span>${projectLinks(p.slug)}</span></div>
	${list(p.bullets)}
</div>`
	)
	.join('')}</section>
<section><h2>Education</h2><div class="item row"><span><b>${escape(education.school)}</b>, ${escape(education.degree)}</span><span>${escape(education.dates)}</span></div></section>
<section><h2>Extracurricular</h2>${list(extracurricular)}</section>
</body></html>`;

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL });
const page = await browser.newPage();
await page.setContent(html, { waitUntil: 'load' });
// The printable area of a Letter page with the margins above, in CSS px.
const printable = { width: (8.5 - 2 * 0.552) * 96, height: (11 - 2 * 0.448) * 96 };
await page.setViewportSize({ width: Math.floor(printable.width), height: 1200 });
await page.emulateMedia({ media: 'print' });
const spare = Math.floor(
	printable.height -
		(await page.evaluate(() => document.documentElement.getBoundingClientRect().height))
);
const pdf = await page.pdf({
	format: 'Letter',
	printBackground: true,
	tagged: true,
	outline: false
});
await browser.close();

const pages = pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g)?.length ?? 0;
if (pages !== 1) {
	console.error(`The résumé runs to ${pages} pages (${-spare}px too long). Shorten the copy.`);
	process.exit(1);
}
writeFileSync(out, pdf);
console.log(`wrote ${out} (one page, ${spare}px to spare)`);
