import Link from 'next/link';
import { NameAndNote } from '@/components/NameAndNote';
import { education, experience, site } from '@/lib/data/site';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
	path: '/why-hire-me',
	title: 'Why hire me',
	description: `How ${site.name} works: shipped software, results measured in money, honest about what didn’t work, and fair lending.`
});

const reasons = [
	{
		title: 'I ship software, not notebooks.',
		body: 'My models come with an API, tests and a model card, so someone else can run them on Monday. Can I borrow.ai has 93 tests; Sentinel has 227.',
		proof: '/projects/can-i-borrow',
		linkText: 'Read the Can I borrow.ai case study'
	},
	{
		title: 'I measure money, not accuracy.',
		body: 'Recoup is judged by dollars recovered. CrediPulse sets its approval cut-offs by what a bad loan would cost, for each loan size.',
		proof: '/projects/recoup',
		linkText: 'Read the Recoup case study'
	},
	{
		title: 'I tell you when the simple thing wins.',
		body: 'In the DSN hackathon a simple store-ratio model beat three tuned boosting models, so that’s what I shipped. In the inflation project, SARIMA did worse than a naive forecast, and I said so.',
		proof: '/projects/dsn-hackathon',
		linkText: 'Read the DSN Hackathon case study'
	},
	{
		title: 'I keep lending fair.',
		body: 'Protected attributes such as race and sex never reach my credit models, and in Can I borrow.ai a test enforces it. Every training run checks for unfair outcomes.',
		proof: '/projects#credipulse',
		linkText: 'See the CrediPulse project'
	}
] as const;

export default function WhyHireMe() {
	return (
		<>
			<h1 className="title">Why hire me</h1>
			<p className="mt-4 leading-[24.3px] text-dim">
				Computer Science graduate and former ML intern at Notzero. Strongest in credit, payments and
				forecasting models, and in explaining them. Now learning more deep learning and LLM work.
				Here is what you get:
			</p>
			<ol className="mt-3">
				{reasons.map((reason) => (
					<li key={reason.title} className="border-b border-hairline py-8">
						<h2 className="text-[21.6px] leading-7 font-semibold text-balance text-fg">
							{reason.title}
						</h2>
						<p className="mt-3 mb-2.5 leading-[24.3px] text-dim">{reason.body}</p>
						<Link href={reason.proof} className="link text-[15.2px]">
							{reason.linkText}
						</Link>
					</li>
				))}
			</ol>
			<section aria-labelledby="background-heading" className="mt-9">
				<h2 id="background-heading" className="mb-2.5 text-dim">
					background
				</h2>
				<div className="grid gap-0.5">
					{[
						...experience.map((job) => ({ name: `${job.role}, ${job.org}`, note: job.dates })),
						{ name: `${education.degree}, ${education.school}`, note: education.dates }
					].map(({ name, note }) => (
						<div key={name} className="row">
							<NameAndNote name={name} note={note} />
						</div>
					))}
				</div>
			</section>
			<div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
				<a href={`mailto:${site.email}`} className="button">
					Get in touch
				</a>
				<Link href="/cv" className="link text-[15.2px]">
					View CV
				</Link>
			</div>
		</>
	);
}
