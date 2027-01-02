import type { ReactNode } from 'react';
import { cards } from '@/lib/data/home';
import { Ink } from './Ink';
import { Stat } from './Stat';

/** A project's moving colours with its number on them, like its card on the home page. Anything put
 * inside takes the number's place. */
export function ProjectBanner({ slug, children }: { slug: string; children?: ReactNode }) {
	const card = cards.find((card) => card.slug === slug);
	return (
		<div className="relative isolate flex min-h-[180px] flex-col items-start justify-between gap-7 rounded-lg p-[18px] text-white">
			<Ink slug={slug} />
			{children ??
				(card && (
					<>
						<Stat>{card.stat}</Stat> <p className="max-w-[92%] font-medium">{card.proof}</p>
					</>
				))}
		</div>
	);
}
