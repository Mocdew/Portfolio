'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { rates } from '@/lib/data/naira';
import { LAST_MONTH, playNaira, SECONDS } from '@/lib/naira-tune';
import { useHydrated } from '@/lib/ui';

const names = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');

function describe(month: number) {
	const rate = rates[month];
	const naira = rate < 100 ? rate.toFixed(2) : Math.round(rate).toLocaleString('en-US');
	return `${names[month % 12]} ${1960 + Math.floor(month / 12)}: $1 = ₦${naira}`;
}

const times = Math.round(rates[LAST_MONTH] / rates[0]).toLocaleString('en-US');
const words = {
	idle: { label: 'Not playing', text: 'The dollar rate, 1960 to 2026' },
	playing: { label: 'Now playing', text: '' },
	heard: { label: 'Last played', text: `$1 now costs ${times} times as much` }
};

/** A music player with one track: 66 years of the naira. The card opens the post it comes from. */
export function NairaPlayer() {
	const ready = useHydrated();
	const [status, setStatus] = useState<keyof typeof words>('idle');
	const [month, setMonth] = useState(0);
	const playing = status === 'playing';
	const progress = status === 'heard' ? 1 : playing ? month / LAST_MONTH : 0;

	const halt = useRef<(() => void) | null>(null);
	useEffect(() => () => halt.current?.(), []);

	function play() {
		let silence = () => {};
		try {
			silence = playNaira();
		} catch {
			// No sound on this device: the months still run.
		}
		const start = performance.now() + 60;
		let frame = 0;
		const step = () => {
			const done = Math.max(0, (performance.now() - start) / (SECONDS * 1000));
			if (done >= 1) {
				halt.current = null;
				setStatus('heard');
				// The last note rings out first.
				setTimeout(silence, 1200);
				return;
			}
			setMonth(Math.round(done * LAST_MONTH));
			frame = requestAnimationFrame(step);
		};
		halt.current = () => {
			cancelAnimationFrame(frame);
			silence();
		};
		setStatus('playing');
		step();
	}

	function stop() {
		halt.current?.();
		halt.current = null;
		setStatus('idle');
	}

	return (
		<section aria-labelledby="naira-heading">
			<h2 id="naira-heading" className="mb-3 text-dim">
				the naira, as music
			</h2>
			<div className="relative rounded-lg border border-hairline bg-card">
				<Link
					href="/blog/the-naira-staircase"
					className="grid grid-cols-[56px_minmax(0,1fr)] items-center gap-3 rounded-lg p-3 pr-[52px]"
				>
					<span
						className={`flex size-14 items-center justify-center rounded-full border border-hairline text-[17px] font-bold text-fg ${playing ? 'animate-disc' : ''}`}
						style={{
							background:
								'radial-gradient(circle, var(--color-card) 0 24%, transparent 25%), repeating-radial-gradient(circle, var(--color-panel) 0 4px, color-mix(in srgb, var(--color-panel) 62%, var(--color-fg)) 5px 6px)'
						}}
						aria-hidden="true"
					>
						₦
					</span>
					<span className="grid gap-[3px]">
						<span className="text-[11.52px] text-dim uppercase">{words[status].label}</span>{' '}
						<strong className="text-[14.72px] font-bold text-fg">The naira falls off cliffs</strong>{' '}
						<span className="text-dim tabular-nums">
							{playing ? describe(month) : words[status].text}
						</span>
						<span className="mt-[5px] block h-[3px] overflow-hidden rounded-full bg-panel">
							<span className="block h-full bg-fg" style={{ width: `${progress * 100}%` }} />
						</span>
					</span>
				</Link>
				<button
					type="button"
					disabled={!ready}
					aria-label={playing ? 'Stop' : 'Play the naira from 1960 to 2026, with sound'}
					onClick={playing ? stop : play}
					className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full border border-hairline bg-bg text-fg after:absolute after:-inset-[7px]"
				>
					<svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
						<path d={playing ? 'M2 1h3v10H2zM7 1h3v10H7z' : 'M3 0L12 6 3 12z'} />
					</svg>
				</button>
			</div>
		</section>
	);
}
