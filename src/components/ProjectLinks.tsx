import type { Project } from '@/lib/data/projects';

/** Where to see a project outside this site: its code, and a demo if there is one. */
export function ProjectLinks({ links }: { links: Project['links'] }) {
	return (
		[
			['GitHub', links.github],
			['Live demo', links.demo],
			['Docs', links.docs]
		] as const
	).map(
		([label, href]) =>
			href && (
				<a
					key={label}
					href={href}
					target="_blank"
					rel="noopener noreferrer"
					className="link text-[15.2px]"
				>
					{label} <span className="sr-only">(opens in a new tab)</span>
				</a>
			)
	);
}
