'use client';

import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import { categories, projects } from '@/lib/data/projects';
import { Chips } from './Chips';
import { ProjectEntry } from './ProjectEntry';

const areas = categories.map((name): [string, number] => [
	name,
	projects.filter((p) => p.category === name).length
]);

/** Every project, with chips that narrow them to one area. */
export function ProjectList() {
	const [area, setArea] = useState<string | null>(null);
	const shown = projects.filter((p) => !area || p.category === area);
	const main = shown.filter((p) => !p.archived);
	const small = shown.filter((p) => p.archived);

	// A jump to a project (from the quick menu, say) must never land on one the chips are hiding.
	useEffect(() => {
		const onHashChange = () => {
			const target = projects.find((p) => p.slug === location.hash.slice(1));
			if (!target || !area || target.category === area) return;
			flushSync(() => setArea(null));
			document.getElementById(target.slug)?.scrollIntoView();
		};
		addEventListener('hashchange', onHashChange);
		return () => removeEventListener('hashchange', onHashChange);
	}, [area]);

	return (
		<>
			<Chips
				label="Filter projects by area"
				options={areas}
				value={area}
				onChange={setArea}
				total={projects.length}
			/>
			<p className="sr-only" aria-live="polite">
				{area && `Showing ${shown.length} ${area} ${shown.length === 1 ? 'project' : 'projects'}`}
			</p>
			{main.length > 0 && (
				<section aria-labelledby="main-projects">
					<h2 id="main-projects" className="sr-only">
						Selected work
					</h2>
					{main.map((project) => (
						<ProjectEntry key={project.slug} project={project} />
					))}
				</section>
			)}
			{small.length > 0 && (
				<section aria-labelledby="small-projects">
					<h2 id="small-projects" className="mt-12 text-dim">
						also built
					</h2>
					{small.map((project) => (
						<ProjectEntry key={project.slug} project={project} />
					))}
				</section>
			)}
		</>
	);
}
