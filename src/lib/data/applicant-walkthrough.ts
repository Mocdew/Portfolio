// Naira. The model is trained on a synthetic Nigerian loan book, so the walkthrough uses
// Nigerian amounts: monthly income and loan requests in ₦.
export const loanAmounts = [
	200000, 400000, 600000, 800000, 1000000, 1200000, 1400000, 1600000, 1800000
] as const;
type LoanAmount = (typeof loanAmounts)[number];

type Applicant = {
	id: string;
	label: string;
	/** Monthly, in naira. */
	income: number;
	creditScore: number;
	debtToIncome: number;
	originalAmount: LoanAmount;
	/** One illustrative percentage per loan amount, in the same order. */
	risk: readonly number[];
	factors: readonly [string, string];
};

// Fictional profiles and hand-authored outputs for a walkthrough of the scoring interface.
// Keep these separate from the case study's reported model results.
export const applicants = [
	{
		id: 'steady-income',
		label: 'Steady income',
		income: 450000,
		creditScore: 748,
		debtToIncome: 16,
		originalAmount: 600000,
		risk: [2.9, 3.2, 3.6, 4, 4.4, 4.9, 5.4, 6, 6.7],
		factors: [
			'A stronger credit score lowers risk.',
			'Existing debt takes up a smaller share of income.'
		]
	},
	{
		id: 'near-threshold',
		label: 'Near the threshold',
		income: 300000,
		creditScore: 677,
		debtToIncome: 29,
		originalAmount: 800000,
		risk: [5.2, 5.8, 6.4, 7.1, 8.0, 9.2, 10.6, 12.2, 14.0],
		factors: [
			'Existing debt already takes up 29% of income.',
			'A midrange credit score offers less offset.'
		]
	},
	{
		id: 'higher-debt',
		label: 'Higher debt burden',
		income: 220000,
		creditScore: 623,
		debtToIncome: 42,
		originalAmount: 1200000,
		risk: [12.1, 13.5, 15.1, 16.9, 18.9, 21.1, 23.5, 26.1, 28.9],
		factors: ['Existing debt takes up 42% of income.', 'A lower credit score adds to the risk.']
	}
] as const satisfies readonly Applicant[];

/** LightGBM threshold reported in the project's held-out validation results (0.075). */
export const reviewThreshold = 7.5;
