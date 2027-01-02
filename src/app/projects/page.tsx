import { ProjectList } from '@/components/ProjectList';
import { site } from '@/lib/data/site';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata({
	path: '/projects',
	title: 'Projects',
	description: `Credit, payments, anti-fraud and forecasting projects by ${site.name}: what each one does, how it was measured and how it works.`
});

export default function Projects() {
	return (
		<>
			<h1 className="title">Projects</h1>
			<p className="mt-4 mb-8 leading-[24.3px] text-dim">
				Real work, with code you can read. Every number is measured on data the model never saw, or
				in simulation where it says so.
			</p>
			<ProjectList />
			<p className="mt-9">
				<a href={site.socials.github} className="link text-[15.2px]">
					Everything else is on GitHub
				</a>
			</p>
		</>
	);
}
