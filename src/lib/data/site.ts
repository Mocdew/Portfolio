export const site = {
	name: 'Olumide Erinfolami',
	// Shown in the big block-letter hero. Keep it short: every letter adds ~9 columns.
	asciiName: 'OLUMIDE',
	role: 'Machine Learning Engineer',
	focus: 'Applied ML for fintech',
	location: 'Lagos, Nigeria',
	// Production address; used for canonical and social-preview URLs and the sitemap. If a custom
	// domain is added, update this and the Sitemap line in public/robots.txt.
	url: 'https://olumide-erinfolami.vercel.app',
	description:
		'I build credit, payments and anti-fraud models for fintech, and ship them as tested software.',
	email: 'anthonyerinfolami@gmail.com',
	phones: ['+234 806 954 1757', '+234 807 561 0080'],
	socials: {
		github: 'https://github.com/Mocdew',
		linkedin: 'https://www.linkedin.com/in/olumide-erinfolami-532b32276/'
	},
	// The PDF is built by scripts/resume.ts (pnpm resume); keep it and the web CV in sync.
	resume: '/Olumide_Erinfolami_Resume.pdf' as string | null
};

export type Job = {
	role: string;
	org: string;
	where: string;
	dates: string;
	/** Bullet points on the CV. Keep in step with the résumé PDF. */
	highlights: string[];
	/** Beside the name on the home page. */
	short: string;
	/** Slug of the project this role produced, if any. */
	project?: string;
};

export const experience: Job[] = [
	{
		role: 'Machine Learning Intern',
		org: 'Notzero Technologies',
		where: 'Nigeria (hybrid)',
		dates: 'Mar 2026 – Sep 2026',
		short: 'ML intern, Mar to Sep 2026',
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
	dates: '2021 – 2026',
	short: 'B.Sc. Computer Science, 2021 to 2026'
};

export const skills: { group: string; items: string[] }[] = [
	{ group: 'Core', items: ['Python', 'SQL', 'Git', 'GitHub Actions'] },
	{
		group: 'Machine learning',
		items: ['scikit-learn', 'LightGBM', 'XGBoost', 'CatBoost', 'SHAP', 'Optuna']
	},
	{
		group: 'Time series',
		items: ['ARIMA / SARIMA', 'GARCH', 'Survival models', 'Thompson sampling']
	},
	{ group: 'Deep learning', items: ['PyTorch (GRU, LSTM)', 'Embeddings', 'Text classification'] },
	{ group: 'Shipping', items: ['Flask', 'FastAPI', 'pytest', 'Docker', 'Streamlit'] }
];
