import type { ReactNode } from 'react';
import type { Project } from '@/lib/data/projects';

/** A project's console design, framed, with a caption. Each theme shows its own version. */
export function ConsoleFigure({
	image,
	children
}: {
	image: Project['image'];
	children: ReactNode;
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
		<figure className="my-8 overflow-hidden rounded-xl border border-hairline bg-panel">
			{versions.map(([src, theme]) => (
				<img
					key={src}
					src={src}
					alt={alt}
					width={width}
					height={height}
					loading="lazy"
					decoding="async"
					className={`h-auto w-full ${theme}`}
				/>
			))}
			<figcaption className="px-4 py-3 text-sm text-muted">{children}</figcaption>
		</figure>
	);
}
