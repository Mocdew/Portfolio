import type { ReactNode } from 'react';
import type { Project } from '@/lib/data/projects';

/** A project's own chart or screen, framed. Each theme shows its own version of the picture; the
 * hidden one is never downloaded. Click for the full size. */
export function ProjectFigure({
	image,
	children
}: {
	image: Project['image'];
	children?: ReactNode;
}) {
	if (!image) return null;
	const { src, srcLight, alt, width, height } = image;
	const versions = srcLight
		? [
				[src, 'dark-only'],
				[srcLight, 'light-only']
			]
		: [[src, '']];
	return (
		<figure className="wide my-8 overflow-hidden rounded-lg border border-hairline bg-card">
			{versions.map(([src, theme]) => (
				<a
					key={src}
					href={src}
					target="_blank"
					rel="noopener"
					aria-label="Open full size"
					className={`block ${theme}`}
				>
					<img
						src={src}
						alt={alt}
						width={width}
						height={height}
						loading="lazy"
						decoding="async"
						className="h-auto w-full"
					/>
				</a>
			))}
			{children && (
				<figcaption className="border-t border-hairline px-4 py-3 text-dim">{children}</figcaption>
			)}
		</figure>
	);
}
