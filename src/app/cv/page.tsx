import Link from 'next/link';
import type { ReactNode } from 'react';
import { NameAndNote } from '@/components/NameAndNote';
import { PillRows } from '@/components/PillRows';
import { caseStudyHref, projects } from '@/lib/data/projects';
import { education, experience, site } from '@/lib/data/site';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
	path: '/cv',
	title: 'CV',
	description: `Experience, technical skills, education and selected machine learning projects by ${site.name}.`
});

const selected = [
	{
		slug: 'can-i-borrow',
		label: 'Credit risk',
		body: 'Built a loan default risk engine that calibrates risk estimates, explains individual predictions and records how each model version was trained. Both models reached about 0.76 ROC-AUC on 51,070 held-out loans.'
	},
	{
		slug: 'paytrace',
		label: 'Payments AI agent',
		body: 'Built an AI agent that traces a payment across a Nigerian shop’s bank, Paystack and OPay records, then explains where the money is and drafts the next step. Its self-trained matcher linked 3,965 of 3,968 simulated payments with no wrong links, and its checks caught 25 of 26 fake receipts.'
	},
	{
		slug: 'sentinel',
		label: 'Anti-money laundering',
		body: 'Built an AML engine that checks a bank’s records against 12 FATF-based policies and explains every finding. On held-out synthetic data, adding anomaly, network and name-matching flags and a LightGBM ranker to the rules raised recall on suspicious customers from 38% to 94% with 51% fewer alerts.'
	},
	{
		slug: 'credipulse',
		label: 'Credit scorecards',
		body: 'Built a scorecard whose point contributions explain each decision. Set cutoffs by expected loss for each loan-size band and benchmarked the scorecard against a LightGBM challenger.'
	},
	{
		slug: 'lendtrial',
		label: 'Credit policy & experimentation',
		body: 'Built a lender policy-testing workspace and public simulator that replays a proposed repeat-loan cap (₦50,000 to ₦75,000) side-by-side on historical snapshots (integrating pinned Can I borrow.ai scores), assigns live borrowers across policy arms, and tracks first-payment misses in SQLite with pause guardrails and CSV audit exports.'
	},
	{
		slug: 'dsn-hackathon',
		label: 'Forecasting',
		body: 'Placed 27th in the DSN Bootcamp qualification hackathon. Error analysis led to a store-ratio model that beat three tuned boosting models in repeated cross-validation.'
	},
	{
		slug: 'naira-volatility',
		label: 'FX volatility',
		body: 'Modelled 66 years of naira–dollar volatility with GARCH-family and Markov-switching models. Showed that most of its apparent volatility persistence comes from policy regimes, and backtested a 1-day Value-at-Risk that passes at 95% and 99%.'
	},
	{
		slug: 'brent-volatility',
		label: 'Financial time series',
		body: 'Forecast Brent crude volatility from 39 years of price data. Gradient boosting on lagged features reached 4.6% MAPE versus 60% for the GARCH baseline on the same horizon.'
	},
	{
		slug: 'clipsmith',
		label: 'Open source',
		body: 'Built and maintain an open-source Claude Code plugin that turns long videos into captioned vertical clips, using faster-whisper transcription, LLM moment scoring and OpenCV face tracking. Outside contributors have had pull requests merged.'
	}
].map((entry) => ({ ...entry, project: projects.find((p) => p.slug === entry.slug)! }));

const skillGroups = [
	{
		group: 'Modeling',
		items: [
			'Tabular ML',
			'Credit scorecards',
			'Survival analysis',
			'Policy experimentation',
			'Time series',
			'Anomaly detection'
		]
	},
	{
		group: 'Evaluation',
		items: ['Calibration', 'Cost-based thresholds', 'SHAP', 'Walk-forward validation']
	},
	{
		group: 'Engineering',
		items: ['Python', 'SQL', 'REST APIs', 'Model versioning', 'Testing and CI']
	}
];
const toolGroups = [
	{
		group: 'ML and data',
		items: ['scikit-learn', 'LightGBM', 'PyTorch', 'SciPy', 'statsmodels', 'pandas']
	},
	{
		group: 'Delivery',
		items: [
			'FastAPI',
			'Flask',
			'TypeScript',
			'React',
			'SvelteKit',
			'SQLite',
			'Docker',
			'pytest',
			'GitHub Actions'
		]
	}
];

const contact = [
	{ label: 'Email', text: site.email, href: `mailto:${site.email}` },
	...site.phones.map((phone) => ({
		label: 'Phone',
		text: phone,
		href: `tel:${phone.replaceAll(' ', '')}`
	})),
	{ label: 'LinkedIn', text: 'olumide-erinfolami', href: site.socials.linkedin },
	{ label: 'GitHub', text: 'Mocdew', href: site.socials.github }
];

export default function Cv() {
	return (
		<>
			<header>
				<h1 className="headline">{site.name}</h1>
				<p className="mt-4 font-semibold text-fg">{site.role}</p>
				<p className="text-dim">
					{site.focus}. Based in {site.location}.
				</p>
				<div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
					{site.resume && (
						<a href={site.resume} download className="button">
							Download PDF
						</a>
					)}
					<Link href="/projects" className="link text-[15.2px]">
						Portfolio and case studies
					</Link>
				</div>
			</header>

			<Section id="contact">
				<dl className="grid gap-0.5">
					{contact.map(({ label, text, href }) => (
						<div
							key={href}
							className="grid grid-cols-[104px_minmax(0,1fr)] gap-4 border-t border-hairline py-2"
						>
							<dt className="text-dim">{label}</dt>
							<dd>
								<a href={href} className="link break-words">
									{text}
								</a>
							</dd>
						</div>
					))}
				</dl>
			</Section>

			<Section id="summary">
				<div className="grid gap-4 leading-[24.3px]">
					<p>
						I build machine learning systems for credit risk, payment recovery and forecasting. I
						focus on calibrated predictions and the decisions that follow them, from the cost of
						missing a default to when it makes sense to retry a payment.
					</p>
					<p>
						At Notzero Technologies, I built Recoup, a failed-payment recovery system with an
						operator console and a rollout gate. My independent work includes loan scoring APIs with
						versioned model cards, an AI agent that traces payments, an anti-money-laundering
						engine, and forecasting experiments that compare new models against established
						baselines.
					</p>
				</div>
			</Section>

			<Section id="experience">
				{experience.map((job) => {
					const project = projects.find((p) => p.slug === job.project);
					return (
						<article key={job.org}>
							<NameAndNote name={`${job.role}, ${job.org}`} note={job.dates} />
							<p className="mt-1 text-[12.48px] text-dim">{job.where}</p>
							<ul className="my-3 grid list-disc gap-2 pl-4 leading-[24.3px] marker:text-dim">
								{job.highlights.map((highlight) => (
									<li key={highlight}>{highlight}</li>
								))}
							</ul>
							{project?.caseStudy && (
								<Link href={caseStudyHref(project)} className="link">
									{project.title} case study
								</Link>
							)}
						</article>
					);
				})}
			</Section>

			<Section id="projects" title="selected projects">
				<div className="grid gap-7">
					{selected.map(({ project, label, body }) => (
						<article key={project.slug}>
							<NameAndNote name={project.title} note={label} />
							<p className="mt-2 mb-2.5 leading-[24.3px]">{body}</p>
							{project.caseStudy ? (
								<Link href={caseStudyHref(project)} className="link">
									{project.title} case study
								</Link>
							) : (
								<a href={project.links.github} className="link">
									{project.title} on GitHub
								</a>
							)}
						</article>
					))}
				</div>
			</Section>

			<Section id="skills">
				<PillRows groups={skillGroups} />
			</Section>

			<Section id="tools">
				<PillRows groups={toolGroups} />
			</Section>

			<Section id="education">
				<NameAndNote name={education.school} note={education.dates} />
				<p className="mt-1">{education.degree}</p>
			</Section>
		</>
	);
}

function Section({
	id,
	title = id,
	children
}: {
	id: string;
	title?: string;
	children: ReactNode;
}) {
	return (
		<section id={id} aria-labelledby={`${id}-heading`} className="mt-9">
			<h2 id={`${id}-heading`} className="mb-2.5 text-dim">
				{title}
			</h2>
			{children}
		</section>
	);
}
