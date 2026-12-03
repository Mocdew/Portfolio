export type Project = {
	slug: string;
	legacySlug?: string;
	title: string;
	/** Primary language badge shown on the card. */
	language: string;
	/** One-line lead: the problem, in plain words. */
	hook: string;
	/** 2–4 sentences on what was built and how it was checked. */
	description: string;
	/** Headline numbers, rendered as highlighted chips. */
	metrics: string[];
	tags: string[];
	links: { github?: string; demo?: string; docs?: string };
	/** Drives the filter chips above the project list. */
	category: Category;
	/** Featured projects get the full-width card at the top of the list. */
	featured?: boolean;
	/** Has a long-form write-up at /projects/<slug> (src/routes/projects/<slug>/+page.svelte). */
	caseStudy?: boolean;
	/** A real chart or screenshot from the project, served from /static/projects. `srcLight` is
	 * the same image for the light theme, at the same size. */
	image?: { src: string; srcLight?: string; alt: string; width: number; height: number };
	private?: boolean;
};

export const categories = [
	'Credit risk',
	'Payments',
	'Forecasting',
	'Segmentation',
	'Product'
] as const;
export type Category = (typeof categories)[number];

const gh = (repo: string) => `https://github.com/Mocdew/${repo}`;

export const lendTrialUrl = 'https://mocdew.github.io/LendTrial/';

// Case studies are static routes under src/routes/projects/, so the path is typed as one of them.
export const caseStudyHref = (p: Pick<Project, 'slug'>) =>
	`/projects/${p.slug}` as
		| '/projects/recoup'
		| '/projects/can-i-borrow'
		| '/projects/dsn-hackathon'
		| '/projects/lendtrial';

export const projects: Project[] = [
	{
		slug: 'can-i-borrow',
		title: 'Can I borrow.ai',
		language: 'Python',
		hook: 'Loan decisions an underwriter can defend.',
		description:
			'End-to-end default-risk engine for Nigerian consumer loans, trained on a synthetic 120,000-loan book in naira. A training pipeline fits and calibrates logistic regression and LightGBM, then writes versioned, auditable model artifacts with auto-generated model cards. Served through a Flask API and web UI with TreeSHAP adverse-action reason codes, a disparate-impact screen on every training run, and protected attributes kept out of the model by a unit test.',
		metrics: [
			'ROC-AUC 0.89 on synthetic data',
			'ECE 0.005',
			'catches 89% of defaults',
			'106 tests'
		],
		tags: ['LightGBM', 'scikit-learn', 'SHAP', 'Flask', 'pytest'],
		links: { github: gh('Can-I-Borrow') },
		category: 'Credit risk',
		featured: true,
		caseStudy: true
	},
	{
		slug: 'lendtrial',
		legacySlug: 'limit-rehearsal',
		title: 'LendTrial',
		language: 'TypeScript',
		hook: 'Test loan policy changes before rollout.',
		description:
			'Compare two repeat-loan caps on the same applications, then simulate a randomized rollout. The console tracks offers, funding and first-payment misses and can pause candidate offers at a preset threshold. Try the synthetic demo or load reference scores exported from Can I borrow.ai.',
		metrics: ['policy replay', 'rollout simulation', 'CSV audit export'],
		tags: ['Credit policy', 'Experiment design', 'SvelteKit', 'Python'],
		links: { github: gh('LendTrial'), demo: lendTrialUrl },
		category: 'Credit risk',
		featured: true,
		caseStudy: true
	},
	{
		slug: 'recoup',
		title: 'Recoup',
		language: 'Python',
		hook: 'Retry failed payments when they will actually go through.',
		description:
			'Built during my ML internship at Notzero Technologies. When a subscription payment fails, Recoup plans the whole retry schedule when to retry, how many times, and when to stop and ask for a new card instead of replaying the fixed 1/3/7-day ladder. A mixture-cure hazard model separates "customer is gone" from "not funded yet" and is pooled across merchants, so small ones still benefit; an exact planner values every candidate schedule in closed form, and Thompson-sampled exploration logs the propensities that cross-fitted, doubly-robust evaluation needs. A deployment gate keeps the old ladder in charge until that evidence clears: in a 45-day simulated rollout it held for six weeks, then switched. Ships with an ops CLI and a FastAPI + React operator console. All results are from simulation.',
		metrics: [
			'+31% recovered per failed invoice (simulation)',
			'$15.93 vs $12.12',
			'+20–35% across 6 perturbed worlds',
			'+19% for small merchants'
		],
		tags: [
			'SciPy',
			'Survival analysis',
			'Contextual bandits',
			'Off-policy evaluation',
			'FastAPI',
			'React'
		],
		// The repo is private (internship work), so a GitHub link would 404 for visitors. If it is
		// made public, add `github: gh('Recoup')` back and drop `private`.
		links: { demo: 'https://recoup-zeta-ten.vercel.app/' },
		category: 'Payments',
		featured: true,
		caseStudy: true,
		private: true
	},
	{
		slug: 'credipulse',
		title: 'CrediPulse',
		language: 'Python',
		hook: 'A credit score that can explain every point.',
		description:
			'Auditable credit scorecard on the Statlog German Credit data. Sign-constrained WOE logistic regression makes per-feature points sum exactly to the score, so they double as adverse-action reason codes. Cutoffs are fitted in money (P(default) × EAD × LGD) per loan-size band, prohibited attributes are excluded, and metrics ship with bootstrap confidence intervals and a DeLong test against a LightGBM challenger. Flask dashboard with single and batch CSV scoring.',
		metrics: ['exact reason codes', 'money-based cutoffs', 'DeLong-tested challenger'],
		tags: ['Scorecard / WOE', 'LightGBM', 'SHAP', 'Flask', 'JavaScript'],
		links: { github: gh('CrediPulse-Explainable-Credit-Scoring-Platform') },
		category: 'Credit risk',
		featured: true
	},
	{
		slug: 'dsn-hackathon',
		title: 'DSN Hackathon 2026',
		language: 'Python',
		hook: 'The simple model won, and I can show why.',
		description:
			'Kaggle qualification hackathon for the DSN Bootcamp. Error analysis showed sales ≈ price × store turnover, so a store-ratio model beat tuned LightGBM, XGBoost and CatBoost under repeated, paired 5-fold cross-validation. Store-format priors cut error on unseen stores, and the 80% prediction intervals hit 79.7% actual coverage. Shipped as a tested package with GitHub Actions CI.',
		metrics: [
			'placed 27th',
			'CV RMSE 1,070.8 vs 1,097–1,101',
			'unseen stores 1,436.6 → 1,171.5',
			'79.7% interval coverage'
		],
		tags: ['Ridge', 'LightGBM', 'XGBoost', 'CatBoost', 'pytest', 'CI'],
		links: { github: gh('DSN') },
		category: 'Forecasting',
		caseStudy: true,
		image: {
			src: '/projects/dsn-hackathon.webp',
			srcLight: '/projects/dsn-hackathon-light.webp',
			alt: 'Bar chart of sales per unit of product price by store: supermarkets sell 14–26× a product’s price, the two corner shops about 2.4×.',
			width: 1200,
			height: 689
		}
	},
	{
		slug: 'brent-volatility',
		title: 'Brent Crude Volatility',
		language: 'Python',
		hook: 'Four decades of oil prices, one surprising winner.',
		description:
			'Forecasts 39 years of Brent crude price volatility. Classical ARIMA and GARCH baselines against gradient boosting on lag features, where the boosted model was far more accurate than GARCH(1,1) on the same horizon.',
		metrics: ['4.6% MAPE vs 60% for GARCH(1,1)'],
		tags: ['statsmodels', 'arch', 'LightGBM', 'Time series'],
		links: { github: gh('Brent-Crude-Oil-Price-Volatility-Forecasting') },
		category: 'Forecasting',
		image: {
			src: '/projects/brent-volatility.webp',
			srcLight: '/projects/brent-volatility-light.webp',
			alt: 'Line chart of 21-day realised Brent volatility: the predicted series tracks the actual one closely, including the 2020 spike.',
			width: 1145,
			height: 449
		}
	},
	{
		slug: 'cpi-inflation',
		title: 'CPI Inflation Forecasting',
		language: 'Python',
		hook: 'Which model actually forecasts US inflation?',
		// Numbers from the repo README's 24-month holdout table.
		description:
			'Benchmarks naive, moving-average, ARIMA, SARIMA, LightGBM and LSTM forecasts of US year-on-year CPI inflation. Models are tuned with walk-forward cross-validation and scored on the last 24 months, which none of them trained on. LightGBM on lag and rolling features came first; SARIMA did worse than the naive forecast.',
		metrics: ['RMSE 0.29 vs 0.46 naive, 0.47 ARIMA', '24-month holdout'],
		tags: ['statsmodels', 'LightGBM', 'PyTorch', 'Time series'],
		links: { github: gh('CPI-Inflation-Forecasting') },
		category: 'Forecasting',
		image: {
			src: '/projects/cpi-inflation.webp',
			srcLight: '/projects/cpi-inflation-light.webp',
			alt: 'Line chart of US CPI year-on-year inflation with ARIMA, SARIMA and LightGBM forecasts against actuals for the test window.',
			width: 1132,
			height: 547
		}
	},
	{
		slug: 'eurusd-volatility',
		title: 'EUR/USD Volatility',
		language: 'Python',
		hook: 'Deep learning versus the econometrics baseline.',
		description:
			'GRU and LSTM models in PyTorch forecasting EUR/USD realised volatility, evaluated against the HAR-RV model, the standard econometric baseline a deep model has to beat to be worth its cost.',
		metrics: ['GRU & LSTM vs HAR-RV'],
		tags: ['PyTorch', 'GRU', 'LSTM', 'HAR-RV'],
		links: { github: gh('EUR-USD-Volatility-Forecasting-with-Deep-Learning') },
		category: 'Forecasting'
	},
	{
		slug: 'tax-draft-assistant',
		title: 'Tax Draft Assistant',
		language: 'Python',
		hook: 'Did my employer take the right amount of tax?',
		description:
			'Turns a Nigerian employee’s payroll summary, payslips and rent receipt into a draft 2026 personal income tax computation. Uploads are read in a sandboxed PyMuPDF + Tesseract worker, and every extracted value is only a suggestion until the user confirms it next to its highlighted source. The demo plants an ₦800 misread to prove the point. Calculations come from a pure, versioned rules module; each draft line links to its rule and evidence, saved drafts can be replayed from their inputs, and editing a confirmed value marks the draft out of date. FastAPI + PostgreSQL backend, React review app, Docker Compose. All data is synthetic and the ruleset awaits a tax reviewer’s sign-off.',
		metrics: [
			'every amount traced to its source',
			'sandboxed OCR',
			'reproducible drafts',
			'68 Python + 59 web tests'
		],
		tags: ['FastAPI', 'PostgreSQL', 'Tesseract OCR', 'PyMuPDF', 'React', 'TypeScript', 'Docker'],
		links: {},
		category: 'Product',
		private: true
	},
	{
		slug: 'deal-desk',
		title: 'Deal Desk',
		language: 'Python',
		hook: 'Proof of what a sponsorship actually delivered.',
		description:
			'Flask SaaS MVP for creators. Google sign-in, YouTube API ingest, brand deals and deliverables, performance measured against the creator’s own baseline, and frozen shareable reports a brand can open without an account, with PDF export. OAuth tokens are encrypted at rest and never logged.',
		metrics: ['Google OAuth', 'encrypted tokens', 'pytest suite'],
		tags: ['Flask', 'OAuth 2.0', 'YouTube API', 'SQLAlchemy', 'pytest'],
		links: { github: gh('MVP') },
		category: 'Product'
	},
	{
		slug: 'customer-segmentation',
		title: 'Customer Segmentation',
		language: 'Python',
		hook: 'Three methods, three answers, one justified pick.',
		description:
			'Segments ~9K credit card holders by spending and payment behaviour. Checks clustering tendency first (Hopkins statistic), reduces with PCA to 85% of variance, then compares K-Means and DBSCAN. The elbow, silhouette and Davies-Bouldin methods disagreed (k = 3, 2, 6), so the choice is argued from the evidence and the clusters are turned into customer personas.',
		metrics: ['9K cardholders', 'silhouette 0.28 at k = 2'],
		tags: ['scikit-learn', 'K-Means', 'DBSCAN', 'PCA'],
		links: { github: gh('Credit-Card-Customer-Segmentation---Cluster-Analysis') },
		category: 'Segmentation',
		image: {
			src: '/projects/customer-segmentation.webp',
			srcLight: '/projects/customer-segmentation-light.webp',
			alt: 'Scatter plot of cardholders on the first two principal components, coloured by K-Means cluster.',
			width: 999,
			height: 547
		}
	}
];
