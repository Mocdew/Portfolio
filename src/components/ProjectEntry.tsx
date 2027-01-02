import Link from 'next/link';
import { cards } from '@/lib/data/home';
import { caseStudyHref, type Project } from '@/lib/data/projects';
import { ScorecardWalkthrough } from './case-study/ScorecardWalkthrough';
import { SentinelWalkthrough } from './case-study/SentinelWalkthrough';
import { ProjectBanner } from './ProjectBanner';
import { ProjectFigure } from './ProjectFigure';
import { ProjectLinks } from './ProjectLinks';
import { ProjectPreview } from './ProjectPreview';

// Projects with a small moving picture of what they do (ProjectPreview.tsx). The others show
// their number.
const previews = ['can-i-borrow', 'recoup', 'sentinel', 'paytrace', 'lendtrial'];

/** One project on the projects page: what it does in plain words, then the detail on demand. */
export function ProjectEntry({ project }: { project: Project }) {
	const { slug, title, hook, pitch } = project;
	const post = cards.find((card) => card.slug === slug)?.href;

	return (
		<article id={slug} className={`border-b border-hairline ${project.archived ? 'py-7' : 'py-9'}`}>
			{!project.archived && (
				<div className="mb-6">
					<ProjectBanner slug={slug}>
						{previews.includes(slug) ? <ProjectPreview slug={slug} /> : undefined}
					</ProjectBanner>
				</div>
			)}
			<p className="text-[14.08px] text-dim">
				{project.category}
				{project.private && ', private code'}
			</p>
			<h3 className="mt-2 text-[21.6px] leading-7 font-semibold text-balance text-fg">
				{/* People click a project's name first, so with a case study it goes there too. */}
				{project.caseStudy ? (
					<Link href={caseStudyHref(project)} className="transition-colors hover:text-dim">
						{title}
					</Link>
				) : (
					title
				)}
			</h3>
			<div className="mt-3 leading-[24.3px]">
				<p className="text-fg">{hook}</p>
				{pitch !== hook && <p className="mt-1.5 text-dim">{pitch}</p>}
			</div>
			<div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 empty:hidden">
				{project.caseStudy && (
					<Link href={caseStudyHref(project)} className="link text-[15.2px]">
						Read the case study
					</Link>
				)}
				{post && (
					<Link href={post} className="link text-[15.2px]">
						Read the post
					</Link>
				)}
				<ProjectLinks links={project.links} />
			</div>
			<details className="group mt-3">
				<Summary>How it works</Summary>
				<p className="leading-[24.3px] text-muted">{project.description}</p>
				<ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Results">
					{project.metrics.map((metric) => (
						<li key={metric} className="pill tabular-nums">
							{metric}
						</li>
					))}
				</ul>
				<p className="mt-3 text-[12.48px] text-dim">Built with {project.tags.join(', ')}</p>
				<ProjectFigure image={project.image} />
			</details>
			{project.specimen && (
				<details className="group">
					<Summary>Try interactive UI</Summary>
					{project.specimen === 'sentinel' ? <SentinelWalkthrough /> : <ScorecardWalkthrough />}
				</details>
			)}
		</article>
	);
}

/** What you click to open a part of an entry. Padded to 40px tall, to be easy to hit. */
function Summary({ children }: { children: string }) {
	return (
		<summary className="flex w-fit list-none items-center gap-2 py-2.5 text-dim transition-colors select-none hover:text-fg [&::-webkit-details-marker]:hidden">
			<svg
				width="10"
				height="10"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				strokeWidth="3.4"
				strokeLinecap="round"
				strokeLinejoin="round"
				aria-hidden="true"
				className="transition-transform duration-200 group-open:rotate-90"
			>
				<path d="M8.2 19.5l7.5-7.5-7.5-7.5" />
			</svg>
			{children}
		</summary>
	);
}
