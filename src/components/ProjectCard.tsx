import Link from 'next/link';
import { caseStudyHref, type Project } from '@/lib/data/projects';
import { ScorecardWalkthrough } from './case-study/ScorecardWalkthrough';
import { SentinelWalkthrough } from './case-study/SentinelWalkthrough';
import { Icon } from './Icon';
import { ProjectPreview } from './ProjectPreview';

// Featured projects with a moving preview (ProjectPreview.tsx) show it beside the text.
const previews = ['can-i-borrow', 'recoup', 'sentinel', 'paytrace', 'lendtrial'];

function Figure({ image }: { image: NonNullable<Project['image']> }) {
	return (
		<figure className="overflow-hidden rounded-xl border border-hairline bg-panel">
			{/* With a light version, each theme shows its own; the hidden one is never downloaded. */}
			{(image.srcLight
				? [
						[image.src, 'dark-only'],
						[image.srcLight, 'light-only']
					]
				: [[image.src, '']]
			).map(([src, only]) => (
				<a
					key={src}
					href={src}
					target="_blank"
					rel="noopener"
					className={`block ${only}`}
					aria-label="Open full size"
				>
					<img
						src={src}
						alt={image.alt}
						width={image.width}
						height={image.height}
						loading="lazy"
						decoding="async"
						className={`h-auto max-h-[28rem] w-full object-contain transition-transform duration-700 ease-out-expo group-hover/card:scale-[1.015]`}
					/>
				</a>
			))}
		</figure>
	);
}

// Featured projects get a framed card: hook, plain-English pitch, then the technical detail on
// demand. The "also built" projects are one-line rows.
export function ProjectCard({
	project,
	featured = false
}: {
	project: Project;
	featured?: boolean;
}) {
	const preview = featured && previews.includes(project.slug);
	const links = (
		[
			['GitHub', project.links.github],
			['Live demo', project.links.demo],
			['Docs', project.links.docs]
		] as [string, string | undefined][]
	).filter((l): l is [string, string] => Boolean(l[1]));

	return (
		<article
			id={project.slug}
			className={`group/card flex h-full flex-col ${featured ? 'rounded-2xl border border-hairline bg-panel p-5 transition-colors duration-500 hover:border-fg/20 sm:p-7' : 'py-5'}`}
		>
			{project.legacySlug && (
				<span id={project.legacySlug} aria-hidden="true" className="block h-0" />
			)}
			{featured && project.image && !preview && (
				<div className="mb-5">
					<Figure image={project.image} />
				</div>
			)}
			<div className={preview ? 'grid gap-6 md:grid-cols-[minmax(0,1fr)_17rem] md:gap-8' : ''}>
				{preview && (
					<div className="md:order-last">
						<ProjectPreview slug={project.slug} />
					</div>
				)}
				<div className="min-w-0">
					<header className="flex items-baseline gap-3">
						<h3
							className={`font-semibold tracking-[-0.02em] text-fg ${featured ? 'text-2xl' : 'text-lg'}`}
						>
							{/* People click a project's name first, so on a case study it goes there too. */}
							{project.caseStudy ? (
								<Link href={caseStudyHref(project)} className="transition-colors hover:text-accent">
									{project.title}
								</Link>
							) : (
								project.title
							)}
						</h3>
						{project.private && (
							<span className="rounded-full border border-hairline px-2 text-xs text-muted">
								private
							</span>
						)}
						{featured && (
							<span className="ml-auto text-xs whitespace-nowrap text-dim">{project.language}</span>
						)}
					</header>
					{featured ? (
						<>
							{/* Plain words first: the hook and the result. The technical detail waits behind "How it works". */}
							<p className="mt-3 text-lg leading-snug font-medium text-fg">{project.hook}</p>
							<p className="mt-3 max-w-[60ch] text-[0.97rem] leading-relaxed text-muted">
								{project.pitch}
							</p>
							<details className="group/details mt-5">
								{/* The padding makes a 40px-tall target; the matching negative margin keeps the layout. */}
								<summary className="-my-3 inline-flex cursor-pointer list-none items-center gap-1.5 py-3 text-sm font-medium text-muted select-none hover:text-fg [&::-webkit-details-marker]:hidden">
									<span
										className="inline-flex transition-transform duration-300 ease-out-expo group-open/details:rotate-90"
										aria-hidden="true"
									>
										<Icon name="arrow-right" size={13} />
									</span>{' '}
									How it works
								</summary>
								<p className="mt-3 text-[0.93rem] leading-relaxed text-muted">
									{project.description}
								</p>
								{project.metrics.length > 0 && (
									<ul className="mt-4 flex flex-wrap gap-2" aria-label="Results">
										{project.metrics.map((metric) => (
											<li
												key={metric}
												className="rounded-full bg-bg px-2.5 py-1 text-xs leading-tight font-medium text-fg tabular-nums"
											>
												{metric}
											</li>
										))}
									</ul>
								)}
								<ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Tech">
									{project.tags.map((tag) => (
										<li
											key={tag}
											className="rounded-full border border-hairline px-2.5 py-0.5 text-xs text-muted"
										>
											{tag}
										</li>
									))}
								</ul>
								{project.image && preview && (
									<div className="mt-4">
										<Figure image={project.image} />
									</div>
								)}
							</details>
						</>
					) : (
						<p className="mt-1.5 max-w-[60ch] text-[0.95rem] leading-relaxed text-muted">
							{project.pitch}
						</p>
					)}
				</div>
			</div>
			{project.specimen && (
				<details className="group/specimen mt-4">
					<summary className="-my-2 inline-flex cursor-pointer list-none items-center gap-1.5 py-2 text-sm font-medium text-fg select-none hover:text-accent [&::-webkit-details-marker]:hidden">
						<span
							className="inline-flex transition-transform duration-300 ease-out-expo group-open/specimen:rotate-90"
							aria-hidden="true"
						>
							<Icon name="arrow-right" size={13} />
						</span>{' '}
						Try interactive UI
					</summary>
					<div className="mt-3">
						{project.specimen === 'sentinel' ? <SentinelWalkthrough /> : <ScorecardWalkthrough />}
					</div>
				</details>
			)}
			{(links.length > 0 || project.caseStudy) && (
				<div
					className={`flex flex-wrap items-center gap-x-4 gap-y-2 text-sm ${featured ? 'mt-auto justify-end pt-5' : 'mt-3'}`}
				>
					{project.caseStudy && (
						<Link
							href={caseStudyHref(project)}
							className={`group/cs -my-2 inline-flex items-center gap-1.5 py-2 font-semibold text-fg transition-colors hover:text-accent ${featured ? 'mr-auto' : ''}`}
						>
							{featured ? 'Read the case study' : 'Case study'}{' '}
							<Icon
								name="arrow-right"
								size={14}
								className="transition-transform duration-300 ease-out-expo group-hover/cs:translate-x-1"
							/>
						</Link>
					)}
					{links.map(([label, href]) => (
						<a
							key={label}
							href={href}
							target="_blank"
							rel="noopener noreferrer"
							className="-my-2 inline-flex items-center gap-1 py-2 text-fg transition-colors hover:text-accent"
						>
							{label}
							<Icon name="arrow-up-right" size={13} />{' '}
							<span className="sr-only">(opens in a new tab)</span>
						</a>
					))}
				</div>
			)}
		</article>
	);
}
