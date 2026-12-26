import Link from 'next/link';
import { Icon } from '@/components/Icon';
import { caseStudyHref, projects } from '@/lib/data/projects';
import { education, experience, site } from '@/lib/data/site';
import { pageMetadata } from '@/lib/metadata';
import './cv.css';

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
		label: 'Modeling',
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
		label: 'Evaluation',
		items: ['Calibration', 'Cost-based thresholds', 'SHAP', 'Walk-forward validation']
	},
	{
		label: 'Engineering',
		items: ['Python', 'SQL', 'REST APIs', 'Model versioning', 'Testing and CI']
	}
];
const toolGroups = [
	{
		label: 'ML and data',
		items: ['scikit-learn', 'LightGBM', 'PyTorch', 'SciPy', 'statsmodels', 'pandas']
	},
	{
		label: 'Delivery',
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

export default function Cv() {
	return (
		<div className="cv-page">
			<div className="cv-grid">
				<header className="cv-identity cv-pad">
					<h1>{site.name}</h1>
					<p className="cv-role">{site.role}</p>
					<p className="cv-intro">
						{site.focus} · {site.location}
					</p>
					<div className="cv-actions">
						{site.resume && (
							<a href={site.resume} download className="cv-download">
								Download PDF <Icon name="arrow-down" size={15} />
							</a>
						)}
						<Link href="/#projects" className="cv-link">
							Portfolio and case studies <span aria-hidden="true">↗</span>
						</Link>
					</div>
				</header>
				<div className="cv-body">
					<section className="cv-pad cv-section" aria-labelledby="cv-summary">
						<h2 id="cv-summary">Summary</h2>
						<p>
							I build machine learning systems for credit risk, payment recovery and forecasting. I
							focus on calibrated predictions and the decisions that follow them, from the cost of
							missing a default to when it makes sense to retry a payment.
						</p>
						<p>
							At Notzero Technologies, I built Recoup, a failed-payment recovery system with an
							operator console and a rollout gate. My independent work includes loan scoring APIs
							with versioned model cards, an AI agent that traces payments, an anti-money-laundering
							engine, and forecasting experiments that compare new models against established
							baselines.
						</p>
					</section>

					<section className="cv-pad cv-section" aria-labelledby="cv-experience">
						<h2 id="cv-experience">Experience</h2>
						{experience.map((job) => {
							const project = projects.find((p) => p.slug === job.project);
							return (
								<article key={job.org} className="cv-entry">
									<div className="cv-entry-head">
										<h3>
											{job.role} <span>· {job.org}</span>
										</h3>
										<p className="cv-entry-meta">{job.dates}</p>
									</div>
									<p className="cv-entry-meta">{job.where}</p>
									<ul className="cv-bullets">
										{job.highlights.map((highlight) => (
											<li key={highlight}>{highlight}</li>
										))}
									</ul>
									{project?.caseStudy && (
										<Link href={caseStudyHref(project)} className="cv-link">
											{project.title} case study <span aria-hidden="true">↗</span>
										</Link>
									)}
								</article>
							);
						})}
					</section>

					<section className="cv-pad cv-section" aria-labelledby="cv-projects">
						<h2 id="cv-projects">Selected projects</h2>
						{selected.map(({ project, label, body }) => (
							<article key={project.slug} className="cv-entry">
								<h3>{project.title}</h3>
								<p className="cv-entry-meta">{label}</p>
								<p>{body}</p>
								{project.caseStudy ? (
									<Link href={caseStudyHref(project)} className="cv-link">
										{project.title} case study <span aria-hidden="true">↗</span>
									</Link>
								) : project.links.github ? (
									<a href={project.links.github} className="cv-link">
										{project.title} on GitHub <span aria-hidden="true">↗</span>
									</a>
								) : null}
							</article>
						))}
					</section>
				</div>
				<aside className="cv-details" aria-label="Contact, skills and education">
					<section className="cv-pad cv-section" aria-labelledby="cv-contact">
						<h2 id="cv-contact">Contact</h2>
						<ul className="cv-contact">
							<li>
								<a href={`mailto:${site.email}`}>
									<Icon name="mail" size={15} /> {site.email}
								</a>
							</li>
							{site.phones.map((phone) => (
								<li key={phone}>
									<a href={`tel:${phone.replaceAll(' ', '')}`}>
										<Icon name="phone" size={15} /> {phone}
									</a>
								</li>
							))}
							<li>
								<a href={site.socials.linkedin}>
									<Icon name="linkedin" size={15} /> LinkedIn
								</a>
							</li>
							<li>
								<a href={site.socials.github}>
									<Icon name="github" size={15} /> GitHub / Mocdew
								</a>
							</li>
						</ul>
					</section>
					{[
						{ id: 'cv-skills', title: 'Skills', groups: skillGroups },
						{ id: 'cv-tools', title: 'Tools', groups: toolGroups }
					].map(({ id, title, groups }) => (
						<section key={id} className="cv-pad cv-section" aria-labelledby={id}>
							<h2 id={id}>{title}</h2>
							<dl className="cv-groups">
								{groups.map(({ label, items }) => (
									<div key={label}>
										<dt className="cv-group-label">{label}</dt>
										<dd>{items.join(' · ')}</dd>
									</div>
								))}
							</dl>
						</section>
					))}
					<section className="cv-pad cv-section" aria-labelledby="cv-education">
						<h2 id="cv-education">Education</h2>
						<h3>{education.school}</h3>
						<p>{education.degree}</p>
						<p className="cv-entry-meta">{education.dates}</p>
					</section>
				</aside>
			</div>
		</div>
	);
}
