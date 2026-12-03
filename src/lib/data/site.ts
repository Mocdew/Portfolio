export const site = {
	name: 'Olumide Erinfolami',
	// Shown in the big block-letter hero. Keep it short: every letter adds ~9 columns.
	asciiName: 'OLUMIDE',
	role: 'Machine Learning Engineer',
	focus: 'Applied ML for fintech',
	location: 'Lagos, Nigeria',
	// Production address; used for canonical and social-preview URLs and the sitemap. If a custom
	// domain is added, update this and the Sitemap line in static/robots.txt.
	url: 'https://olumide-erinfolami.vercel.app',
	description:
		'Machine learning engineer building credit-risk, forecasting and payments models for fintech, shipped as APIs with tests, model cards and honest limitations.',
	email: 'anthonyerinfolami@gmail.com',
	phones: ['+234 806 954 1757', '+234 807 561 0080'],
	socials: {
		github: 'https://github.com/Mocdew',
		linkedin: 'https://www.linkedin.com/in/olumide-erinfolami-532b32276/'
	},
	// Keep the public PDF in /static and the web CV in sync.
	resume: '/Olumide_Erinfolami_Resume.pdf' as string | null,
	// Buttondown username for the blog's email signup (buttondown.com/<username>). The subscribe
	// form is hidden while this is null. New posts are emailed by .github/workflows/notify-subscribers.yml.
	newsletter: 'erinfolami' as string | null
};

export type Job = {
	role: string;
	org: string;
	where: string;
	dates: string;
	/** Bullet points shown on the home page timeline. Keep in step with the résumé. */
	highlights: string[];
	/** Anchor of the project card this role produced, if any. */
	project?: string;
};

export const experience: Job[] = [
	{
		role: 'Machine Learning Intern',
		org: 'Notzero Technologies',
		where: 'Nigeria (hybrid)',
		dates: 'Mar 2026 – Sep 2026',
		highlights: [
			'Built Recoup, which decides when to retry a failed subscription payment, how many times, and when to ask for a new card, replacing the fixed 1/3/7-day retry rule.',
			'Modelled the chance each customer can pay at each retry time with probabilistic models in Python and SciPy, shared across merchants so small businesses with little history still benefit.',
			'Recovered 31% more revenue per failed payment than the fixed rule in simulation ($15.93 vs $12.12), and 20–35% more across six stress-test scenarios.',
			'Added a safety gate that blocks rollout until real-world evidence confirms the gain.'
		],
		project: 'recoup'
	}
];

export const education = {
	degree: 'B.Sc. Computer Science',
	school: 'Covenant University',
	dates: '2021 – 2026'
};

/** `note` is a short line under the group name: what I actually do with these, not a keyword dump. */
export type Skill = { group: string; items: string[]; note?: string };

export const skills: Skill[] = [
	{
		group: 'Languages & tools',
		note: 'reproducible, CI-backed',
		items: ['Python', 'SQL', 'Git', 'GitHub Actions', 'Jupyter']
	},
	{
		group: 'Machine learning',
		note: 'calibrated and cost-aware',
		items: [
			'scikit-learn',
			'LightGBM',
			'XGBoost',
			'CatBoost',
			'Optuna',
			'Calibration',
			'Cost-sensitive thresholds',
			'SHAP'
		]
	},
	{
		group: 'Deep learning & NLP',
		note: 'only when it beats the baseline',
		items: ['PyTorch', 'GRU / LSTM', 'TF-IDF', 'Embeddings', 'Text classification']
	},
	{
		group: 'Time series & statistics',
		note: 'econometric baselines first',
		items: [
			'ARIMA / SARIMA',
			'GARCH',
			'HAR-RV',
			'SciPy',
			'Hierarchical models',
			'Thompson sampling'
		]
	},
	{
		group: 'Deployment & data',
		note: 'shipped as tested APIs',
		items: [
			'Flask REST APIs',
			'pytest',
			'Model versioning',
			'Streamlit',
			'Gradio',
			'pandas',
			'NumPy',
			'Plotly'
		]
	}
];
