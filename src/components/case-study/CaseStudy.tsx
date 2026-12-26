import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icon } from '@/components/Icon';
import { caseStudyHref, projects } from '@/lib/data/projects';
import { site } from '@/lib/data/site';

type Props = {
	slug: string;
	/** Two or three plain-English sentences: what it is and why it matters. */
	summary: string;
	children: ReactNode;
};

export function CaseStudy({ slug, summary, children }: Props) {
	const project = projects.find((p) => p.slug === slug)!;
	const others = projects.filter((p) => p.caseStudy && p.slug !== slug);
	const links = (
		[
			['GitHub', project.links.github],
			['Live demo', project.links.demo]
		] as [string, string | undefined][]
	).filter((l): l is [string, string] => Boolean(l[1]));

	return (
		<article className="py-16 sm:py-20">
			<p className="text-sm text-muted">
				<Link href={`/#${project.slug}`} className="transition-colors hover:text-fg">
					← All projects
				</Link>{' '}
				<span className="text-dim" aria-hidden="true">
					/
				</span>{' '}
				<span className="text-dim">{project.category} case study</span>
			</p>
			<h1 className="mt-10 text-4xl font-bold tracking-[-0.04em] text-balance text-fg sm:text-5xl">
				{project.title}
			</h1>
			<p className="mt-4 text-xl leading-snug font-medium text-fg">{project.hook}</p>
			<p className="mt-3 max-w-prose font-sans leading-relaxed text-muted">{summary}</p>
			<ul className="mt-6 flex flex-wrap gap-2" aria-label="Results">
				{project.metrics.map((metric) => (
					<li
						key={metric}
						className="rounded-full bg-panel px-2.5 py-1 text-xs font-medium text-fg tabular-nums"
					>
						{metric}
					</li>
				))}
			</ul>
			<div className="mt-6 flex flex-wrap gap-3 text-sm">
				{links.map(([label, href]) => (
					<a
						key={label}
						href={href}
						target="_blank"
						rel="noopener noreferrer"
						className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-hairline px-4 text-fg transition-colors hover:border-fg/30 hover:bg-panel"
					>
						{label}
						<Icon name="arrow-up-right" size={13} />{' '}
						<span className="sr-only">(opens in a new tab)</span>
					</a>
				))}
			</div>
			<div className="case-study mt-14 space-y-14">{children}</div>
			<footer className="mt-16 border-t border-hairline pt-8">
				{others.length > 0 && (
					<>
						<h2 className="text-lg font-semibold tracking-tight text-fg">
							{others.length > 1 ? 'More case studies' : 'Next case study'}
						</h2>
						<ul className="mt-3 space-y-2">
							{others.map((other) => (
								<li key={other.slug}>
									<Link
										href={caseStudyHref(other)}
										className="group inline-flex items-baseline gap-2"
									>
										<span className="font-semibold text-fg transition-colors group-hover:text-accent">
											{other.title}
										</span>{' '}
										<span className="font-sans text-sm text-muted">{other.hook}</span>
									</Link>
								</li>
							))}
						</ul>
					</>
				)}
				<div className="mt-8 flex flex-wrap gap-3 text-sm">
					<a
						href={`mailto:${site.email}`}
						className="inline-flex min-h-11 items-center gap-2 rounded-full bg-fg px-5 font-semibold text-bg transition-transform duration-300 ease-out-expo hover:-translate-y-0.5"
					>
						<Icon name="mail" size={15} /> Talk to me about this
					</a>
					<Link
						href="/why-hire-me"
						className="inline-flex min-h-11 items-center rounded-full border border-hairline px-5 font-medium text-muted transition-colors hover:border-fg/30 hover:text-fg"
					>
						Why hire me
					</Link>
				</div>
			</footer>
		</article>
	);
}
