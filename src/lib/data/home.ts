// What the home page shows, and what each of its views keeps. Names, one-line hooks and links come
// from projects.ts; the toolkit, job and degree come from site.ts.

/** The switch under the introduction. */
export const views = [
	{ id: 'all', label: 'All' },
	{ id: 'credit', label: 'Credit' },
	{ id: 'payments', label: 'Payments' },
	{ id: 'fraud', label: 'Fraud' }
] as const;
export type View = (typeof views)[number]['id'];

/** The second paragraph of the introduction. */
export const about: Record<View, string> = {
	all: 'Most of my work sits where money changes hands: who gets a loan, when to retry a payment that failed, and which transaction looks wrong.',
	credit:
		'In credit, I work out who can safely borrow and how much, and give a plain-English reason for every decision.',
	payments:
		'In payments, I work out when to retry one that failed, and where the money went when a customer says “I’ve paid”.',
	fraud:
		'In fraud, I pick out the transactions a compliance team should look at first, and the “I’ve paid” receipts that are fake.'
};

export type Card = {
	/** Slug in projects.ts. Also picks the card's colours (lib/ink.ts). */
	slug: string;
	/** The number in the corner. */
	stat: string;
	/** Says what the number is and how it was measured. Follows the project's hook. */
	proof: string;
	views: View[];
	/** Where the card goes, if not to the project itself. */
	href?: string;
};

/** In order. The projects page and the case studies borrow the number and its proof. */
export const cards: Card[] = [
	{
		slug: 'can-i-borrow',
		stat: '80%',
		proof: 'Catches 80% of defaults on loans it had never seen.',
		views: ['all', 'credit']
	},
	{
		slug: 'recoup',
		stat: '+31%',
		proof: 'Recovers 31% more, in simulation.',
		views: ['all', 'payments']
	},
	{
		slug: 'sentinel',
		stat: '94%',
		proof: 'Finds 94% of planted cases. Rules find 38%.',
		views: ['all', 'fraud']
	},
	{
		slug: 'paytrace',
		stat: '3,965',
		proof: '3,965 of 3,968 matched, in simulation.',
		views: ['all', 'payments']
	},
	// In the fraud view, PayTrace leads with the fake receipts it catches.
	{
		slug: 'paytrace',
		stat: '25 of 26',
		proof: 'Caught 25 of 26 fake “I’ve paid” receipts, in simulation.',
		views: ['fraud']
	},
	{
		slug: 'naira-volatility',
		stat: '×1,894',
		proof: 'A dollar costs 1,894 times its 1960 price.',
		views: ['all'],
		href: '/blog/the-naira-staircase'
	},
	{
		slug: 'lendtrial',
		stat: '₦50k or ₦75k',
		proof: 'Pauses itself if missed payments climb.',
		views: ['all', 'credit']
	},
	{
		slug: 'dsn-hackathon',
		stat: '27th',
		proof: 'One ratio beat three tuned models.',
		views: ['all']
	},
	{
		slug: 'credipulse',
		stat: '632',
		proof: '632 is a sample applicant.',
		views: ['all', 'credit']
	},
	{
		slug: 'clipsmith',
		stat: 'Free',
		proof: 'Open source.',
		views: ['all']
	}
];

/** The one-line rows under "also built", in order. They open the code. */
export const alsoBuilt: { slug: string; views: View[] }[] = [
	{ slug: 'brent-volatility', views: ['all'] },
	{ slug: 'cpi-inflation', views: ['all'] },
	{ slug: 'eurusd-volatility', views: ['all'] },
	{ slug: 'customer-segmentation', views: ['all', 'credit'] },
	{ slug: 'deal-desk', views: ['all'] }
];

/** What each view keeps of the toolkit in site.ts. "All" keeps everything. */
export const tools: Record<Exclude<View, 'all'>, string[]> = {
	credit: ['Python', 'scikit-learn', 'LightGBM', 'SHAP', 'Flask', 'pytest'],
	payments: ['Python', 'scikit-learn', 'Survival models', 'Thompson sampling', 'FastAPI', 'pytest'],
	fraud: ['Python', 'scikit-learn', 'LightGBM', 'SHAP', 'FastAPI', 'pytest', 'Streamlit']
};

/** The blog tag each view shows posts for. "All" shows the newest, whatever their tags. */
export const postTag: Record<Exclude<View, 'all'>, string> = {
	credit: 'credit',
	payments: 'payments',
	fraud: 'fraud'
};
