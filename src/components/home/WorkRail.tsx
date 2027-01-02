'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { cards, type View } from '@/lib/data/home';
import { findProject, projectHref } from '@/lib/data/projects';
import { prefersReducedMotion } from '@/lib/motion';
import { useHydrated } from '@/lib/ui';
import { Ink } from '../Ink';
import { Stat } from '../Stat';
import styles from './WorkRail.module.css';

/** The project cards: a row that runs off the right edge of the page, with arrows to move it. */
export function WorkRail({ view }: { view: View }) {
	const rail = useRef<HTMLUListElement>(null);
	const ready = useHydrated();

	function move(direction: 1 | -1) {
		const node = rail.current!;
		node.scrollBy({
			left: direction * node.clientWidth * 0.72,
			behavior: prefersReducedMotion() ? 'auto' : 'smooth'
		});
	}

	return (
		<section id="work" aria-labelledby="work-heading" className="animate-enter">
			<div className="mb-3 flex items-center justify-between gap-4">
				<h2 id="work-heading" className="text-dim">
					selected work
				</h2>
				<div className="flex gap-1.5">
					{(
						[
							[-1, 'Previous projects', 'M15.8 19.5 8.3 12l7.5-7.5'],
							[1, 'Next projects', 'M8.2 19.5l7.5-7.5-7.5-7.5']
						] as const
					).map(([direction, label, path]) => (
						<button
							key={label}
							type="button"
							aria-label={label}
							disabled={!ready}
							onClick={() => move(direction)}
							className="relative flex size-[30px] items-center justify-center rounded-full border border-hairline bg-card text-dim transition-[color,background-color,border-color,scale] duration-180 after:absolute after:-inset-x-[3px] after:-inset-y-2 hover:border-fg/24 hover:bg-panel hover:text-fg active:scale-94"
						>
							<svg
								width="15"
								height="15"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2.9"
								strokeLinecap="round"
								strokeLinejoin="round"
								aria-hidden="true"
							>
								<path d={path} />
							</svg>
						</button>
					))}
				</div>
			</div>
			<ul
				ref={rail}
				className={styles.rail}
				onFocus={(e) => {
					// Browsers leave a half-hidden card where it is when you tab to it. Only for the
					// keyboard: a card that moved under a mouse press would lose the click.
					if (e.target.matches(':focus-visible'))
						e.target.scrollIntoView({ block: 'nearest', inline: 'nearest' });
				}}
			>
				{cards
					.filter((card) => card.views.includes(view))
					.map((card) => {
						const project = findProject(card.slug);
						return (
							<li key={card.slug}>
								<Link href={card.href ?? projectHref(project)} className={styles.card}>
									<Ink slug={card.slug} />
									<Stat>{card.stat}</Stat>{' '}
									<span className="grid max-w-[92%] gap-2">
										<strong className="font-semibold">{project.title}</strong>{' '}
										<span className="text-[13.12px] leading-[1.45]">
											{project.hook} {card.proof}
										</span>
									</span>
								</Link>
							</li>
						);
					})}
			</ul>
		</section>
	);
}
