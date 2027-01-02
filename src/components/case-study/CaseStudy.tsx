import Link from 'next/link';
import type { ReactNode } from 'react';
import { NameAndNote } from '@/components/NameAndNote';
import { ProjectBanner } from '@/components/ProjectBanner';
import { ProjectLinks } from '@/components/ProjectLinks';
import { caseStudyHref, findProject, projects } from '@/lib/data/projects';
import { site } from '@/lib/data/site';

type Props = {
	slug: string;
	/** Two or three plain-English sentences: what it is and why it matters. */
	summary: string;
	children: ReactNode;
};

export function CaseStudy({ slug, summary, children }: Props) {
	const project = findProject(slug);
	const others = projects.filter((p) => p.caseStudy && p.slug !== slug);

	return (
		<article>
			<Link href={`/projects#${slug}`} className="link text-[15.2px]">
				Back to projects
			</Link>
			<header className="mt-6 grid gap-4 border-b border-hairline pb-10">
				<p className="text-[14.08px] text-dim">{project.category} case study</p>
				<h1 className="headline">{project.title}</h1>
				<p className="text-[1.08rem] leading-[1.8] text-dim">
					<span className="text-fg">{project.hook}</span> {summary}
				</p>
				<div className="mt-3">
					<ProjectBanner slug={slug} />
				</div>
				<ul className="flex flex-wrap gap-1.5" aria-label="Results">
					{project.metrics.map((metric) => (
						<li key={metric} className="pill tabular-nums">
							{metric}
						</li>
					))}
				</ul>
				<div className="flex flex-wrap gap-x-5 gap-y-2">
					<ProjectLinks links={project.links} />
				</div>
			</header>
			<div className="case-study">{children}</div>
			<footer className="mt-12 border-t border-hairline pt-8">
				<h2 className="mb-2.5 text-dim">more case studies</h2>
				<ul className="grid gap-0.5">
					{others.map((other) => (
						<li key={other.slug}>
							<Link href={caseStudyHref(other)} className="row">
								<NameAndNote name={other.title} note={other.hook.replace(/\.$/, '')} />
							</Link>
						</li>
					))}
				</ul>
				<div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
					<a href={`mailto:${site.email}`} className="button">
						Talk to me about this
					</a>
					<Link href="/why-hire-me" className="link text-[15.2px]">
						Why hire me
					</Link>
				</div>
			</footer>
		</article>
	);
}
