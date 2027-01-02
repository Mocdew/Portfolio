'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { formatMonth, type Post } from '@/lib/blog';
import { about, alsoBuilt, tools, type View } from '@/lib/data/home';
import { findProject, projects } from '@/lib/data/projects';
import { education, experience, site, skills } from '@/lib/data/site';
import { NameAndNote } from '../NameAndNote';
import { PillRows } from '../PillRows';
import { NairaPlayer } from './NairaPlayer';
import { Stickers } from './Stickers';
import { ViewSwitch } from './ViewSwitch';
import { WorkRail } from './WorkRail';

/** Everything on the home page. The switch narrows all of it to one line of work. */
export function Home({ posts }: { posts: Record<View, Post[]> }) {
	const [view, setView] = useState<View>('all');
	const kept = view === 'all' ? null : tools[view];
	const toolkit = skills
		.map(({ group, items }) => ({
			group,
			items: items.filter((item) => !kept || kept.includes(item))
		}))
		.filter(({ items }) => items.length > 0);
	const small = alsoBuilt
		.filter((entry) => entry.views.includes(view))
		.map((entry) => findProject(entry.slug));

	useOldLinks();

	return (
		<div className="flex flex-col gap-9">
			<section aria-label="Introduction" className="grid animate-enter gap-[18px]">
				<p className="text-dim">Lagos, UTC+1. Open to ML roles and contract work.</p>
				<h1 className="sr-only">
					{site.name}, {site.role.toLowerCase()}
				</h1>
				<div className="grid gap-4" aria-live="polite">
					{view === 'all' && (
						<p>
							I’m Olumide. I build credit, payments and anti-fraud models for fintech, and ship them
							as tested software. <mark>I&nbsp;keep the receipt for every number.</mark>
						</p>
					)}
					<p>{about[view]}</p>
				</div>
				<ViewSwitch view={view} onChange={setView} />
			</section>

			<WorkRail key={view} view={view} />

			<section id="toolkit" aria-labelledby="toolkit-heading">
				<h2 id="toolkit-heading" className="mb-2.5 text-dim">
					toolkit
				</h2>
				<PillRows groups={toolkit} />
			</section>

			<section id="experience" aria-labelledby="experience-heading">
				<div className="mb-2.5 flex justify-between gap-4">
					<h2 id="experience-heading" className="text-dim">
						experience
					</h2>
					<Link href="/why-hire-me" className="quiet text-[13.12px]">
						How I work
					</Link>
				</div>
				<div className="grid gap-0.5">
					{[
						...experience.map((job) => ({ name: job.org, note: job.short })),
						{ name: education.school, note: education.short }
					].map(({ name, note }) => (
						<div key={name} className="row">
							<NameAndNote name={name} note={note} />
						</div>
					))}
				</div>
			</section>

			{small.length > 0 && (
				<section aria-labelledby="also-built-heading">
					<div className="mb-2.5 flex justify-between gap-4">
						<h2 id="also-built-heading" className="text-dim">
							also built
						</h2>
						<Link href="/projects" className="quiet text-[13.12px]">
							View all
						</Link>
					</div>
					<ul className="grid gap-0.5">
						{small.map((project) => (
							<li key={project.slug}>
								<a
									href={project.links.github}
									target="_blank"
									rel="noopener noreferrer"
									className="row"
								>
									<NameAndNote name={project.title} note={project.hook.replace(/\.$/, '')} />
									<span className="sr-only">(opens in a new tab)</span>
								</a>
							</li>
						))}
					</ul>
				</section>
			)}

			{posts[view].length > 0 && (
				<section id="writing" aria-labelledby="writing-heading">
					<div className="mb-2.5 flex justify-between gap-4">
						<h2 id="writing-heading" className="text-dim">
							writing
						</h2>
						<Link href="/blog" className="quiet text-[13.12px]">
							View all
						</Link>
					</div>
					<ul className="grid gap-0.5">
						{posts[view].map((post) => (
							<li key={post.slug}>
								<Link href={`/blog/${post.slug}`} className="row">
									<NameAndNote name={post.title} note={formatMonth(post.date)} />
									<p className="text-dim">{post.description}</p>
								</Link>
							</li>
						))}
					</ul>
				</section>
			)}

			<NairaPlayer />
			{/* Kept inside the column: Next scrolls a new page to its outermost elements, and these
			start above the header. */}
			<Stickers view={view} />
		</div>
	);
}

/** Projects used to be listed on this page, so a link such as /#sentinel goes on to where that
 * project is now. */
function useOldLinks() {
	const router = useRouter();
	useEffect(() => {
		const id = location.hash.slice(1);
		const project = projects.find((p) => p.slug === id || p.legacySlug === id);
		if (project) router.replace(`/projects#${project.slug}`);
		else if (id === 'projects') document.getElementById('work')?.scrollIntoView();
	}, [router]);
}
