export type Project = {
	slug: string;
	legacySlug?: string;
	title: string;
	/** Primary language badge shown on the card. */
	language: string;
	/** One-line lead: the problem, in plain words. */
	hook: string;
	/** Plain-English pitch shown on the projects page: the result first, then what it does, no
	 * jargon. For the smaller projects it is one sentence. */
	pitch: string;
	/** 2–4 sentences on what was built and how it was checked. */
	description: string;
	/** Headline numbers, rendered as chips. */
	metrics: string[];
	tags: string[];
	links: { github?: string; demo?: string; docs?: string };
	/** Drives the filter chips above the project list. */
	category: Category;
	/** Featured projects come first on the projects page, and show their pitch in full. */
	featured?: boolean;
	/** Has a long-form write-up at /projects/<slug> (src/app/projects/<slug>/page.tsx). */
	caseStudy?: boolean;
	/** A real chart or screenshot from the project, served from /public/projects. `srcLight` is
	 * the same image for the light theme, at the same size. */
	image?: { src: string; srcLight?: string; alt: string; width: number; height: number };
	/** Optional interactive UI specimen, shown with the project on the projects page. */
	specimen?: 'sentinel' | 'credipulse';
	private?: boolean;
	/** An older or smaller project: one line under "also built", and left out of the quick menu. */
	archived?: boolean;
};

export const categories = [
	'Credit risk',
	'Payments',
	'Financial crime',
	'Forecasting',
	'Segmentation',
	'Product'
] as const;
export type Category = (typeof categories)[number];

const gh = (repo: string) => `https://github.com/Mocdew/${repo}`;

export const lendTrialUrl = 'https://mocdew.github.io/LendTrial/';

// Case studies are static routes under src/app/projects/, so the path is typed as one of them.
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
		hook: 'Loan decisions a lender can defend.',
		pitch:
			'Flags 80% of loans that later default, tested on 51,070 loans the model never saw. Trained on 255,000 consumer loans. Every decision comes with plain-English reasons the applicant can be given, every training run checks for unfair treatment, and 93 tests keep it honest. It runs as an API and a web app.',
		description:
			'End-to-end default-risk engine trained on 255K consumer loans. A training pipeline fits and calibrates logistic regression and LightGBM, then writes versioned, auditable model artifacts with auto-generated model cards. Served through a Flask API and web UI with TreeSHAP adverse-action reason codes, a disparate-impact screen on every training run, and protected attributes kept out of the model by a unit test.',
		metrics: ['ROC-AUC 0.76', 'ECE 0.004', 'catches 80% of defaults', '93 tests'],
		tags: ['LightGBM', 'scikit-learn', 'SHAP', 'Flask', 'pytest'],
		links: { github: gh('Can-I-Borrow') },
		featured: true,
		category: 'Credit risk',
		caseStudy: true,
		image: {
			src: '/projects/can-i-borrow.webp',
			srcLight: '/projects/can-i-borrow-light.webp',
			alt: 'Can I borrow.ai underwriter review console showing a 10.1% calibrated default probability against the 8.5% cost-tuned cutoff alongside TreeSHAP adverse-action reason bars.',
			width: 1200,
			height: 640
		}
	},
	{
		slug: 'recoup',
		title: 'Recoup',
		language: 'Python',
		hook: 'Retries a failed payment when it will actually go through.',
		pitch:
			'Recovers 31% more money per failed subscription payment than the usual “retry after 1, 3 and 7 days” rule ($15.93 vs $12.12, in simulation), and 19% more for small merchants. It predicts when each customer is likely to have funds, plans the whole retry schedule, and knows when to stop and ask for a new card. A safety switch keeps the old rule in charge until real data proves the new one is better. Built during my internship at Notzero Technologies.',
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
		featured: true,
		category: 'Payments',
		caseStudy: true,
		private: true,
		image: {
			src: '/projects/recoup.webp',
			srcLight: '/projects/recoup-light.webp',
			alt: 'Recoup operator console comparing $15.93 recovered per failed invoice against $12.12 for the fixed 1/3/7-day ladder, alongside the 45-day rollout gate switching on Day 42.',
			width: 1200,
			height: 640
		}
	},
	{
		slug: 'sentinel',
		title: 'Sentinel',
		language: 'Python',
		hook: 'Anti-money-laundering checks that show their work.',
		pitch:
			'Finds 94% of planted suspicious activity, against 38% for rules alone, while sending analysts 51% fewer alerts. A bank’s policies are written as plain rules; machine learning only flags and ranks cases. Every finding comes with its reason, its evidence and a suggested fix, and every run is logged so the results can’t be quietly changed. 227 tests. Measured on a synthetic bank.',
		// Numbers from the repo README's Gate 2 and Gate 3 results on its synthetic bank.
		description:
			'Checks whether a bank’s anti-money-laundering programme follows its own policies, with the FATF Recommendations as the baseline. Twelve policies written as YAML run over customers, accounts, transactions, alerts and cases, and every finding carries its reason, evidence and fix. Rules decide; machine learning only flags and ranks: Isolation Forest anomaly detection, payment-network patterns such as cycles and fan-in hubs, fuzzy sanctions-name matching, and a LightGBM ranker trained on analyst decisions, with SHAP reasons. A model runs only once its model card is approved, every run is hashed into a tamper-evident audit log, a watcher drafts policy updates from FATF and UN list changes for an officer to approve, and a Streamlit dashboard gives each role only its own tools. Measured on the last 15 days of a synthetic bank with 112,566 transactions, held out from training.',
		metrics: [
			'recall 38% → 94% vs rules alone',
			'51% fewer alerts',
			'99 of 99 planted breaches caught',
			'227 tests'
		],
		tags: ['LightGBM', 'Isolation Forest', 'NetworkX', 'SHAP', 'Streamlit', 'pytest'],
		links: { github: gh('Sentinel') },
		featured: true,
		category: 'Financial crime',
		specimen: 'sentinel'
	},
	{
		slug: 'paytrace',
		title: 'PayTrace',
		language: 'Python',
		hook: 'Find out where a payment went, and what to do about it.',
		pitch:
			'An AI agent for small Nigerian businesses. Give it a transaction ID and it traces the money across the bank account, Paystack and OPay, explains any delay, and drafts the next step. It matched 3,965 of 3,968 payments with no wrong matches, and caught 25 of 26 fake “I’ve paid” receipts (six months of simulated payments). The detective work is plain Python; Claude only writes the final report.',
		// Numbers from the repo README's results table, scored against the simulator's hidden answer key.
		description:
			'An AI agent that investigates payments for small Nigerian businesses. Given a transaction ID, it traces the payment across the shop’s bank account, Paystack and OPay, says where the money is now, whether it is really late and why, and drafts the next step. Records are linked by a logistic-regression matcher that trains itself without hand labels: exact-reference matches are its positives, then it sees them again with the reference hidden, so it learns to match mangled references from the account, name, amount, fees and timing. A protect mode stops duplicate bill payments, fake “I’ve paid” receipts and emails asking to change a supplier’s bank details. The investigation is plain Python; Claude only writes up the finished report. Scored on six months of simulated payments.',
		metrics: [
			'3,965 of 3,968 payments linked (simulation)',
			'no wrong links',
			'168 of 168 failure causes',
			'25 of 26 fake receipts caught'
		],
		tags: ['scikit-learn', 'Record linkage', 'FastAPI', 'Claude API', 'pytest'],
		links: { github: gh('PayTrace'), demo: 'https://paytrace-rose.vercel.app/' },
		featured: true,
		category: 'Payments'
	},
	{
		slug: 'lendtrial',
		legacySlug: 'limit-rehearsal',
		title: 'LendTrial',
		language: 'TypeScript',
		hook: 'Test a loan policy change before real customers feel it.',
		pitch:
			'Replay two loan limits on the same applicants, then simulate a careful rollout that pauses itself if missed payments start to climb. Every decision exports to a CSV audit trail. Try it in the browser with sample data, or load scores from Can I borrow.ai.',
		description:
			'Compare two repeat-loan caps on historical application snapshots, assign eligible live borrowers across control and candidate policies, and monitor funding and first-payment misses in SQLite with pause guardrails and CSV audit exports. Try the synthetic browser demo or score snapshots through Can I borrow.ai.',
		metrics: ['policy replay', 'live pilot monitor', 'CSV audit export'],
		tags: ['Credit policy', 'Experiment design', 'SvelteKit', 'SQLite', 'Python'],
		links: { github: gh('LendTrial'), demo: lendTrialUrl },
		featured: true,
		category: 'Credit risk',
		caseStudy: true,
		image: {
			src: '/projects/lendtrial.webp',
			srcLight: '/projects/lendtrial-light.webp',
			alt: 'LendTrial policy sandbox comparing ₦50,000 and ₦75,000 repeat-loan caps before launch and tracking Day 54 first-payment miss rates against a 5 percentage point pause rule.',
			width: 1200,
			height: 640
		}
	},
	{
		slug: 'dsn-hackathon',
		title: 'DSN Hackathon 2026',
		language: 'Python',
		hook: 'The simple model won, and I can show why.',
		pitch: 'Placed 27th. A simple model beat three heavily tuned ones, and the write-up shows why.',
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
		slug: 'credipulse',
		title: 'CrediPulse',
		language: 'Python',
		hook: 'A credit score that can explain every point.',
		pitch: 'A credit score where every point is also the reason for the decision.',
		description:
			'Auditable credit scorecard on the Statlog German Credit data. Sign-constrained WOE logistic regression makes per-feature points sum exactly to the score, so they double as adverse-action reason codes. Cutoffs are fitted in money (P(default) × EAD × LGD) per loan-size band, prohibited attributes are excluded, and metrics ship with bootstrap confidence intervals and a DeLong test against a LightGBM challenger. Flask dashboard with single and batch CSV scoring.',
		metrics: ['exact reason codes', 'money-based cutoffs', 'DeLong-tested challenger'],
		tags: ['Scorecard / WOE', 'LightGBM', 'SHAP', 'Flask', 'JavaScript'],
		links: { github: gh('CrediPulse-Explainable-Credit-Scoring-Platform') },
		category: 'Credit risk',
		specimen: 'credipulse',
		image: {
			src: '/projects/credipulse.webp',
			srcLight: '/projects/credipulse-light.webp',
			alt: 'CrediPulse scorecard dashboard showing signed WOE feature points summing to 632 alongside money-based loan-band cutoffs and auto-generated adverse-action reasons.',
			width: 1200,
			height: 640
		}
	},
	{
		slug: 'naira-volatility',
		title: 'Naira–Dollar Volatility',
		language: 'Python',
		hook: 'The naira doesn’t slide. It falls off cliffs.',
		pitch: '66 years of the naira, and why its wild swings are mostly policy changes, not chance.',
		// Written up on the blog as "The naira falls off cliffs" and "The naira is calm. Will it last?".
		description:
			'Models 66 years of the naira against the US dollar, 1960–2026. Ten policy regimes are dated and tested for structural breaks (CUSUM, ICSS, Bai-Perron). GARCH, EGARCH and GJR-GARCH with three error distributions, a two-state Markov-switching model and a GARCH-X with oil and inflation are then fitted and compared. Adding regime dummies drops estimated persistence from 1.000 to 0.96 (GARCH) and 0.86 (GJR), so most of the naira’s apparent volatility persistence is regime persistence. After the 2023 unification, GJR-GARCH gave the best rolling daily forecasts, and its 1-day Value-at-Risk passes the Kupiec and Christoffersen backtests at 95% and 99%.',
		metrics: [
			'66 years of FX data',
			'GJR persistence 1.00 → 0.86 with regime dummies',
			'1-day VaR passes backtests at 95% and 99%'
		],
		tags: ['arch', 'statsmodels', 'GARCH', 'Markov switching', 'Value-at-Risk'],
		links: { github: gh('Naira-to-Dollar-Volatility-Forecasting') },
		category: 'Forecasting'
	},
	{
		slug: 'clipsmith',
		title: 'Clipsmith',
		language: 'Python',
		hook: 'Turn a long video into captioned Shorts with one command.',
		pitch:
			'Open-source tool that turns long videos into captioned Shorts on your own computer. Other developers have contributed to it.',
		description:
			'Open-source Claude Code plugin that finds the best moments in a podcast, interview or stream and renders them as captioned vertical clips; the videos never leave the user’s computer. faster-whisper transcribes, transcript and audio cues such as laughter and raised voices shortlist candidate moments, and an LLM scores them for hook, payoff and emotion, then double-checks each pick. OpenCV face tracking keeps whoever is talking in frame, filler words and dead air are cut, and every clip is checked for black frames, silence, loudness and caption problems before review. Approvals and trims in the review editor build a local taste profile for later runs. MIT-licensed and tested in CI, with pull requests merged from outside contributors.',
		metrics: ['open source (MIT)', 'runs locally', 'outside contributors'],
		tags: ['faster-whisper', 'OpenCV', 'ffmpeg', 'Claude Code plugin', 'pytest', 'Docker'],
		links: { github: gh('ai-clipper') },
		category: 'Product'
	},
	{
		slug: 'brent-volatility',
		title: 'Brent Crude Volatility',
		language: 'Python',
		hook: 'Four decades of oil prices, one surprising winner.',
		pitch: 'Four decades of oil prices, one surprising winner.',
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
		},
		archived: true
	},
	{
		slug: 'cpi-inflation',
		title: 'CPI Inflation Forecasting',
		language: 'Python',
		hook: 'Which model actually forecasts US inflation?',
		pitch: 'Which model actually forecasts US inflation?',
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
		},
		archived: true
	},
	{
		slug: 'eurusd-volatility',
		title: 'EUR/USD Volatility',
		language: 'Python',
		hook: 'Deep learning versus the econometrics baseline.',
		pitch: 'Deep learning versus the econometrics baseline.',
		description:
			'GRU and LSTM models in PyTorch forecasting EUR/USD realised volatility, evaluated against the HAR-RV model, the standard econometric baseline a deep model has to beat to be worth its cost.',
		metrics: ['GRU & LSTM vs HAR-RV'],
		tags: ['PyTorch', 'GRU', 'LSTM', 'HAR-RV'],
		links: { github: gh('EUR-USD-Volatility-Forecasting-with-Deep-Learning') },
		category: 'Forecasting',
		archived: true
	},
	{
		slug: 'customer-segmentation',
		title: 'Customer Segmentation',
		language: 'Python',
		hook: 'Three methods, three answers, one justified pick.',
		pitch: 'Three methods, three answers, one justified pick.',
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
		},
		archived: true
	},
	{
		slug: 'deal-desk',
		title: 'Deal Desk',
		language: 'Python',
		hook: 'Proof of what a sponsorship actually delivered.',
		pitch: 'Proof of what a sponsorship actually delivered.',
		description:
			'Flask SaaS MVP for creators. Google sign-in, YouTube API ingest, brand deals and deliverables, performance measured against the creator’s own baseline, and frozen shareable reports a brand can open without an account, with PDF export. OAuth tokens are encrypted at rest and never logged.',
		metrics: ['Google OAuth', 'encrypted tokens', 'pytest suite'],
		tags: ['Flask', 'OAuth 2.0', 'YouTube API', 'SQLAlchemy', 'pytest'],
		links: { github: gh('MVP') },
		category: 'Product',
		archived: true
	},
	{
		slug: 'tax-draft-assistant',
		title: 'Tax Draft Assistant',
		language: 'Python',
		hook: 'Did my employer take the right amount of tax?',
		pitch: 'Did my employer take the right amount of tax?',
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
		private: true,
		image: {
			src: '/projects/tax-draft-assistant.webp',
			srcLight: '/projects/tax-draft-assistant-light.webp',
			alt: 'Tax Draft Assistant verification view pairing a highlighted NGN 1,800,000 rent receipt span against an unconfirmed NGN 1,800,800 OCR suggestion.',
			width: 1200,
			height: 640
		},
		archived: true
	}
];

/** The main projects, in order. The rest are one-line rows under "also built". */
export const mainProjects = projects.filter((p) => !p.archived);

export const findProject = (slug: string) => projects.find((p) => p.slug === slug)!;

/** Where a project is written up: its case study, or its entry on the projects page. */
export const projectHref = (p: Project) => (p.caseStudy ? caseStudyHref(p) : `/projects#${p.slug}`);
