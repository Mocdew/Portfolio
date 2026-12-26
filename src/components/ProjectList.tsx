'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { categories, homeProjects as projects, type Category } from '@/lib/data/projects';
import { prefersReducedMotion } from '@/lib/motion';
import { ProjectCard } from './ProjectCard';

const counts = Object.fromEntries(
	categories.map((c) => [c, projects.filter((p) => p.category === c).length])
);
const chips = categories.filter((c) => counts[c] > 0);

// The project cards and the chips that filter them. Chips work like swatches: hovering one previews
// which projects it covers, clicking one keeps only those.
export function ProjectList() {
	const [filter, setFilter] = useState<Category | null>(null);
	const [preview, setPreview] = useState<Category | null>(null);
	const shown = filter ? projects.filter((p) => p.category === filter) : projects;
	const featured = shown.filter((p) => p.featured);
	const rest = shown.filter((p) => !p.featured);
	const dimmed = (category: Category) => preview !== null && preview !== category;

	const root = useRef<HTMLDivElement>(null);
	/** Where each card was just before the filter changed. */
	const before = useRef<Map<string, DOMRect> | null>(null);
	const cards = () => [...root.current!.querySelectorAll<HTMLElement>('[data-flip]')];

	function changeFilter(next: Category | null) {
		before.current = new Map(
			cards().map((card) => [card.dataset.flip!, card.getBoundingClientRect()])
		);
		setFilter(next);
	}

	// Cards that stay slide from their old place to the new one; cards that appear fade in.
	useLayoutEffect(() => {
		const old = before.current;
		before.current = null;
		if (!old || prefersReducedMotion()) return;
		for (const card of cards()) {
			const from = old.get(card.dataset.flip!);
			if (!from) {
				card.animate([{ opacity: 0 }, {}], 300);
				continue;
			}
			const to = card.getBoundingClientRect();
			const [x, y] = [from.left - to.left, from.top - to.top];
			if (x || y)
				card.animate([{ transform: `translate(${x}px, ${y}px)` }, {}], {
					duration: 500,
					easing: 'cubic-bezier(0.33, 1, 0.68, 1)'
				});
		}
	}, [filter]);

	// A jump to a project (from the command palette, an old link or the experience timeline) must
	// never land on a card the filter is hiding.
	useEffect(() => {
		const onHashChange = () => {
			const id = location.hash.slice(1);
			const target = projects.find((p) => p.slug === id || p.legacySlug === id);
			if (!target || !filter || target.category === filter) return;
			flushSync(() => setFilter(null));
			document.getElementById(id)?.scrollIntoView();
		};
		addEventListener('hashchange', onHashChange);
		return () => removeEventListener('hashchange', onHashChange);
	}, [filter]);

	return (
		<div ref={root}>
			<div
				className="mt-8 flex flex-wrap gap-2 text-sm"
				role="group"
				aria-label="Filter projects by area"
				onPointerLeave={() => setPreview(null)}
			>
				{[null, ...chips].map((option) => {
					const on = filter === option;
					return (
						<button
							key={option ?? 'All'}
							type="button"
							aria-pressed={on}
							onClick={() => changeFilter(option)}
							onPointerEnter={() => setPreview(option)}
							onFocus={() => setPreview(option)}
							onBlur={() => setPreview(null)}
							className={`inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 font-medium transition-[color,background-color,border-color,scale] duration-300 ease-out-expo active:scale-95 ${on ? 'border-accent bg-accent text-bg' : 'border-hairline text-muted hover:border-fg/30 hover:text-fg'}`}
						>
							{option ?? 'All'}{' '}
							<span className={`font-mono text-xs ${on ? 'text-bg' : 'text-dim'}`}>
								{option ? counts[option] : projects.length}
							</span>
						</button>
					);
				})}
			</div>
			<p className="sr-only" aria-live="polite">
				{filter ? `Showing ${shown.length} ${filter} projects` : ''}
			</p>
			{featured.length > 0 && (
				<>
					<h3 className="sr-only">Featured</h3>
					<ol className="mt-8 space-y-5">
						{featured.map((project) => (
							<li
								key={project.slug}
								data-flip={project.slug}
								className={`transition-opacity duration-300 ${dimmed(project.category) ? 'opacity-30' : ''}`}
							>
								<ProjectCard project={project} featured />
							</li>
						))}
					</ol>
				</>
			)}
			{rest.length > 0 && (
				<>
					<h3 className="mt-12 mb-4 text-sm font-medium text-dim">Also built</h3>
					<ol className="border-t border-hairline">
						{rest.map((project) => (
							<li
								key={project.slug}
								data-flip={project.slug}
								className={`border-b border-hairline transition-opacity duration-300 ${dimmed(project.category) ? 'opacity-30' : ''}`}
							>
								<ProjectCard project={project} />
							</li>
						))}
					</ol>
				</>
			)}
		</div>
	);
}
