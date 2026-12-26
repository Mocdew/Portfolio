import Link from 'next/link';
import { CopyEmailButton } from '@/components/CopyEmailButton';
import { CountUp } from '@/components/CountUp';
import { DotField } from '@/components/DotField';
import { Icon } from '@/components/Icon';
import { PostList } from '@/components/PostList';
import { ProjectList } from '@/components/ProjectList';
import { Reveal } from '@/components/Reveal';
import { SectionHeading } from '@/components/SectionHeading';
import { Signature } from '@/components/Signature';
import { StatusBadge } from '@/components/StatusBadge';
import { caseStudyHref, homeProjects } from '@/lib/data/projects';
import { education, experience, site, skills } from '@/lib/data/site';
import { pageMetadata } from '@/lib/metadata';
import { getPosts } from '@/lib/posts';

export const metadata = pageMetadata({ path: '/' });

// The proof, in plain sentences. Each number counts up once and links to its write-up; the
// "ticket" says how the number was measured.
const proof = [
	{
		slug: 'can-i-borrow',
		href: caseStudyHref({ slug: 'can-i-borrow' }),
		title: 'Can I borrow.ai',
		value: 80,
		suffix: '%',
		after: 'of loans that went on to default were flagged, on 51,070 loans it never saw.',
		ticket: 'held-out test set'
	},
	{
		slug: 'recoup',
		href: caseStudyHref({ slug: 'recoup' }),
		title: 'Recoup',
		value: 31,
		prefix: '+',
		suffix: '%',
		after: 'more money recovered per failed payment than the standard retry rule.',
		ticket: 'Notzero · simulation'
	},
	{
		slug: 'sentinel',
		href: '#sentinel',
		title: 'Sentinel',
		value: 94,
		suffix: '%',
		after: 'of planted suspicious activity caught, up from 38% with rules alone.',
		ticket: 'synthetic bank'
	}
] as const;

// Where to find me, right under the intro so nobody has to scroll for it.
const findMe = [
	{ href: site.socials.linkedin, label: 'LinkedIn', icon: 'linkedin', external: true },
	{ href: site.socials.github, label: 'GitHub', icon: 'github', external: true },
	{ href: `mailto:${site.email}`, label: site.email, icon: 'mail', external: false }
] as const;

export default function Home() {
	const posts = getPosts();
	const latestPosts = posts.slice(0, 3);

	return (
		<>
			<section id="hero" className="relative pt-14 pb-16 sm:pt-20 sm:pb-20">
				<div className="pointer-events-none absolute -inset-x-24 -top-24 bottom-0 -z-10 hidden sm:block">
					<DotField />
				</div>
				<h1 className="sr-only">
					{site.name}, {site.role}
				</h1>
				<Signature name={site.name} />
				<p className="mt-8 max-w-[34rem] text-[1.6rem] leading-[1.2] font-semibold tracking-[-0.03em] text-balance text-fg sm:text-[2rem]">
					I build credit and payments models that fintechs can actually ship.
				</p>
				<p className="mt-5 max-w-[38rem] text-[1.0625rem] leading-relaxed text-muted">
					I'm Olumide, a machine learning engineer in Lagos. I build models that decide who gets a
					loan, when to retry a failed payment, and which transactions look like fraud. Then I ship
					them.
				</p>
				<div className="mt-9 flex flex-wrap items-center gap-3 text-sm">
					<a
						href={`mailto:${site.email}`}
						className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-fg px-5 font-semibold text-bg shadow-[0_6px_20px_rgb(0_0_0/0.12)] transition-[translate,box-shadow] duration-300 ease-out-expo hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgb(0_0_0/0.18)]"
					>
						<span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden="true" /> Email me{' '}
						<Icon
							name="arrow-right"
							size={15}
							className="transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5"
						/>
					</a>
					<a
						href="#projects"
						className="inline-flex min-h-11 items-center rounded-full border border-hairline px-5 font-medium text-fg transition-colors hover:border-fg/30 hover:bg-panel"
					>
						See my work
					</a>
					<a
						href={site.resume ?? '/cv'}
						download={site.resume ? '' : undefined}
						className="inline-flex min-h-11 items-center gap-2 rounded-full border border-hairline px-5 font-medium text-fg transition-colors hover:border-fg/30 hover:bg-panel"
					>
						<Icon name="file" size={15} /> Download CV
					</a>
					<span className="w-full sm:ml-1 sm:w-auto">
						<StatusBadge />
					</span>
				</div>
				<ul
					className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm"
					aria-label="Find me online"
				>
					{findMe.map(({ href, label, icon, external }) => (
						<li key={label}>
							<a
								href={href}
								target={external ? '_blank' : undefined}
								rel={external ? 'noopener noreferrer' : undefined}
								className="group inline-flex min-h-11 items-center gap-2 font-medium text-muted transition-colors hover:text-fg"
							>
								<span className="flex h-8 w-8 items-center justify-center rounded-full border border-hairline transition-[background-color,border-color,translate] duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:border-fg/30 group-hover:bg-panel">
									<Icon name={icon} size={15} />
								</span>{' '}
								<span className="break-all">{label}</span>{' '}
								{external && <span className="sr-only">(opens in a new tab)</span>}
							</a>
						</li>
					))}
				</ul>
			</section>

			<section aria-labelledby="start-here-heading" className="pb-6">
				<h2 id="start-here-heading" className="mb-2 text-sm font-medium text-dim">
					Start here
				</h2>
				<ul className="border-t border-hairline">
					{proof.map((item, i) => {
						// A plain link to a card on this page fires hashchange, which the project filter needs.
						const Anchor = item.href.startsWith('#') ? 'a' : Link;
						return (
							<Reveal key={item.slug} className="border-b border-hairline" as="li" delay={i * 70}>
								<Anchor
									href={item.href}
									className="group flex items-center gap-6 py-6 transition-colors"
								>
									<span className="min-w-0 flex-1">
										<span className="block text-[1.35rem] leading-[1.25] font-medium tracking-[-0.02em] text-balance text-fg sm:text-[1.65rem]">
											<strong className="text-[1.55em] leading-none font-bold tracking-[-0.045em] transition-colors duration-300 group-hover:text-accent">
												<CountUp
													value={item.value}
													prefix={'prefix' in item ? item.prefix : ''}
													suffix={item.suffix}
													delay={i === 0 ? 900 : 0}
												/>
											</strong>{' '}
											{item.after}
										</span>{' '}
										<span className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
											<span className="font-semibold text-fg">{item.title}</span>{' '}
											<span className="text-dim">{item.ticket}</span>
										</span>
									</span>{' '}
									<Icon
										name="arrow-right"
										size={20}
										className="shrink-0 text-dim transition-[color,translate] duration-300 ease-out-expo group-hover:translate-x-1 group-hover:text-accent"
									/>
								</Anchor>
							</Reveal>
						);
					})}
				</ul>
			</section>

			<section id="projects" aria-labelledby="projects-heading" className="py-16">
				<SectionHeading id="projects" title="Selected work" meta={String(homeProjects.length)} />
				<Reveal className="max-w-prose leading-relaxed text-muted" as="p">
					Real work, with code you can read. Every number is measured on data the model never saw,
					or in simulation where it says so.
				</Reveal>
				<ProjectList />
				<p className="mt-8 text-right text-sm">
					<a
						href={site.socials.github}
						className="inline-flex items-center gap-1 text-muted transition-colors hover:text-accent"
					>
						Everything else is on GitHub <Icon name="arrow-up-right" size={13} />
					</a>
				</p>
			</section>

			<section id="experience" aria-labelledby="experience-heading" className="py-16">
				<SectionHeading id="experience" title="Experience" />
				<ol className="relative space-y-10 border-l border-hairline pl-7">
					{experience.map((job) => (
						<Reveal key={job.org} className="relative" as="li">
							<span
								className="absolute top-1.5 -left-[2.07rem] flex h-3 w-3 items-center justify-center"
								aria-hidden="true"
							>
								<span className="relative h-2.5 w-2.5 rounded-full border-2 border-bg bg-signal" />
							</span>
							<div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
								<h3 className="text-lg font-semibold tracking-tight text-fg">
									{job.role}
									<span className="font-normal text-muted">, {job.org}</span>
								</h3>
								<span className="font-mono text-xs text-muted tabular-nums">{job.dates}</span>
							</div>
							<p className="mt-1 text-sm text-dim">{job.where}</p>
							<ul className="mt-4 space-y-2.5 text-[0.95rem] leading-relaxed text-muted">
								{(job.brief ?? job.highlights).map((point) => (
									<li key={point} className="flex gap-3">
										<span
											className="mt-[0.6rem] h-1 w-1 shrink-0 rounded-full bg-dim"
											aria-hidden="true"
										/>
										<span>{point}</span>
									</li>
								))}
							</ul>
							{job.project && (
								<a
									href={`#${job.project}`}
									className="link mt-4 inline-flex items-center gap-1 text-sm"
								>
									See the project <Icon name="arrow-up-right" size={13} className="-rotate-45" />
								</a>
							)}
						</Reveal>
					))}
					<Reveal className="relative" as="li">
						<span
							className="absolute top-1.5 -left-[2.07rem] h-2.5 w-2.5 translate-x-[0.0625rem] rounded-full border-2 border-bg bg-dim"
							aria-hidden="true"
						/>
						<div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
							<h3 className="text-lg font-semibold tracking-tight text-fg">
								{education.degree}
								<span className="font-normal text-muted">, {education.school}</span>
							</h3>
							<span className="font-mono text-xs text-muted tabular-nums">{education.dates}</span>
						</div>
					</Reveal>
				</ol>
				<Reveal className="mt-10 text-sm" as="p">
					<Link href="/why-hire-me" className="link inline-flex items-center gap-1">
						How I work <Icon name="arrow-right" size={14} />
					</Link>
				</Reveal>
			</section>

			<section id="toolkit" aria-labelledby="toolkit-heading" className="py-16">
				<SectionHeading id="toolkit" title="Toolkit" />
				<dl className="divide-y divide-hairline border-y border-hairline">
					{skills.map(({ group, items, note }, i) => (
						<Reveal
							key={group}
							className="grid gap-x-8 gap-y-3 py-5 sm:grid-cols-[13rem_1fr]"
							as="div"
							delay={i * 50}
						>
							<dt>
								<span className="font-semibold text-fg">{group}</span>{' '}
								{note && <span className="mt-0.5 block text-sm text-dim">{note}</span>}
							</dt>
							<dd className="flex flex-wrap content-start gap-1.5">
								{items.map((item) => (
									<span
										key={item}
										className="rounded-full border border-hairline bg-panel px-2.5 py-1 text-xs text-muted transition-colors hover:border-accent/40 hover:text-fg"
									>
										{item}
									</span>
								))}
							</dd>
						</Reveal>
					))}
				</dl>
			</section>

			{latestPosts.length > 0 && (
				<section id="writing" aria-labelledby="writing-heading" className="py-16">
					<SectionHeading
						id="writing"
						title="Writing"
						meta={`${posts.length} ${posts.length === 1 ? 'post' : 'posts'}`}
					/>
					<Reveal as="div">
						<PostList posts={latestPosts} />
					</Reveal>
					<p className="mt-6 text-right text-sm">
						<Link
							href="/blog"
							className="inline-flex items-center gap-1 text-muted transition-colors hover:text-accent"
						>
							All posts <Icon name="arrow-right" size={14} />
						</Link>
					</p>
				</section>
			)}

			<section id="contact" aria-labelledby="contact-heading" className="py-16 pb-24">
				<SectionHeading id="contact" title="Contact" />
				<Reveal as="div">
					<p className="max-w-[34rem] text-[1.6rem] leading-[1.2] font-semibold tracking-[-0.03em] text-balance text-fg sm:text-[2rem]">
						Let's build something that pays for itself.
					</p>
					<p className="mt-4 max-w-[36rem] text-lg leading-relaxed text-muted">
						Hiring for a machine learning role, or need a credit, payments or fraud model built?
						Email me. I'm in {site.location} and open to hybrid work.
					</p>
					<a
						href={`mailto:${site.email}`}
						className="group mt-10 block w-fit max-w-full text-[clamp(1.35rem,5.2vw,2.6rem)] leading-tight font-bold tracking-[-0.035em] break-all text-fg"
					>
						<span className="bg-[linear-gradient(var(--color-signal),var(--color-signal))] bg-[length:0%_3px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 ease-out-expo group-hover:bg-[length:100%_3px]">
							{site.email}
						</span>
					</a>
					<div className="mt-8 flex flex-wrap gap-3 text-sm">
						<CopyEmailButton className="inline-flex min-h-11 items-center gap-2 rounded-full bg-fg px-5 font-semibold text-bg transition-transform duration-300 ease-out-expo hover:-translate-y-0.5">
							<Icon name="copy" size={15} /> Copy email
						</CopyEmailButton>
						<a
							href={site.socials.linkedin}
							className="inline-flex min-h-11 items-center gap-2 rounded-full border border-hairline px-5 font-medium text-muted transition-colors hover:border-fg/30 hover:text-fg"
						>
							<Icon name="linkedin" size={15} /> LinkedIn
						</a>
						<a
							href={site.socials.github}
							className="inline-flex min-h-11 items-center gap-2 rounded-full border border-hairline px-5 font-medium text-muted transition-colors hover:border-fg/30 hover:text-fg"
						>
							<Icon name="github" size={15} /> GitHub
						</a>
					</div>
				</Reveal>
			</section>
		</>
	);
}
