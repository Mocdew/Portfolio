'use client';

import { useRef, type PointerEvent } from 'react';
import type { View } from '@/lib/data/home';
import styles from './Stickers.module.css';

type Sticker = {
	/** File name in public/stickers. */
	name: string;
	width: number;
	height: number;
	side: 'left' | 'right';
	/** Distance from that side of the window: the least, a share of its width, and the most. */
	edge: [number, number, number];
	top: number;
	tilt: number;
	views: View[];
};

const everywhere: View[] = ['all', 'credit', 'payments', 'fraud'];

// The tools' marks belong to their projects (drawings from Simple Icons, CC0). The rest are mine:
// a Lagos danfo, a card machine, a naira coin, a real barcode that reads HIRE OLUMIDE.
// prettier-ignore
const stickers: Sticker[] = [
	{ name: 'lagos-bus', width: 112, height: 69.6, side: 'left', edge: [22, 3.6, 50], top: 74, tilt: -7, views: everywhere },
	{ name: 'github', width: 88, height: 88, side: 'right', edge: [70, 8, 120], top: 75, tilt: 12, views: everywhere },
	{ name: 'pytorch', width: 88.6, height: 103.5, side: 'left', edge: [105, 11.7, 170], top: 218, tilt: 10, views: ['all'] },
	{ name: 'docker', width: 98, height: 80.1, side: 'right', edge: [100, 11, 165], top: 222, tilt: -8, views: ['all'] },
	{ name: 'python', width: 92, height: 92, side: 'left', edge: [35, 5, 70], top: 418, tilt: -8, views: everywhere },
	{ name: 'fastapi', width: 84, height: 84, side: 'right', edge: [45, 6, 95], top: 342, tilt: 10, views: ['all', 'payments', 'fraud'] },
	{ name: 'unseen-loans', width: 150, height: 70.8, side: 'left', edge: [70, 7.9, 136], top: 636, tilt: -4, views: ['all', 'credit'] },
	{ name: 'card-machine', width: 92, height: 158.6, side: 'right', edge: [85, 9, 140], top: 842, tilt: 7, views: ['all', 'payments'] },
	{ name: 'git', width: 86, height: 86, side: 'left', edge: [30, 4.5, 65], top: 858, tilt: 12, views: everywhere },
	{ name: 'decision-tree', width: 92, height: 122.7, side: 'right', edge: [120, 12, 180], top: 1070, tilt: -6, views: ['all', 'credit', 'fraud'] },
	{ name: 'naira-coin', width: 88, height: 88, side: 'left', edge: [115, 11, 170], top: 1082, tilt: -10, views: ['all', 'payments'] },
	{ name: 'fake-stamp', width: 126, height: 67.4, side: 'right', edge: [62, 6.6, 105], top: 1302, tilt: 9, views: ['all', 'payments', 'fraud'] },
	{ name: 'race-bib', width: 92, height: 84.6, side: 'left', edge: [42, 5.6, 82], top: 1300, tilt: 7, views: ['all'] },
	{ name: 'streamlit', width: 98, height: 58.9, side: 'right', edge: [110, 11, 165], top: 1506, tilt: -7, views: ['all', 'fraud'] },
	{ name: 'magnifier', width: 92, height: 92, side: 'left', edge: [110, 11, 165], top: 1520, tilt: -6, views: ['all', 'fraud'] },
	{ name: 'terminal', width: 134, height: 82, side: 'right', edge: [50, 5.4, 86], top: 1716, tilt: 6, views: ['all', 'fraud'] },
	{ name: 'hire-label', width: 140, height: 74.3, side: 'left', edge: [40, 5, 76], top: 1752, tilt: -6, views: everywhere }
];

/** Stickers down both sides of the page, to pick up and move about. Decoration only, and only where
 * there is room beside the column; narrower screens never download them. */
export function Stickers({ view }: { view: View }) {
	const layer = useRef(1);

	return (
		<div className={styles.layer} aria-hidden="true">
			{stickers.map((sticker) => (
				<DraggableSticker
					key={sticker.name}
					sticker={sticker}
					shown={sticker.views.includes(view)}
					/** The last one picked up lies on top. */
					onGrab={() => ++layer.current}
				/>
			))}
		</div>
	);
}

function DraggableSticker({
	sticker: { name, width, height, side, edge, top, tilt },
	shown,
	onGrab
}: {
	sticker: Sticker;
	shown: boolean;
	onGrab: () => number;
}) {
	const moved = useRef({ x: 0, y: 0 });
	const grip = useRef<{ x: number; y: number } | null>(null);

	function grab(e: PointerEvent<HTMLDivElement>) {
		if (e.button) return;
		e.preventDefault();
		grip.current = { x: e.clientX - moved.current.x, y: e.clientY - moved.current.y };
		e.currentTarget.setPointerCapture(e.pointerId);
		e.currentTarget.style.zIndex = String(onGrab());
		e.currentTarget.dataset.held = '';
	}
	function drag(e: PointerEvent<HTMLDivElement>) {
		if (!grip.current) return;
		moved.current = { x: e.clientX - grip.current.x, y: e.clientY - grip.current.y };
		e.currentTarget.style.setProperty('--x', `${moved.current.x}px`);
		e.currentTarget.style.setProperty('--y', `${moved.current.y}px`);
	}
	function drop(e: PointerEvent<HTMLDivElement>) {
		grip.current = null;
		delete e.currentTarget.dataset.held;
	}

	return (
		<div
			className={styles.sticker}
			data-away={shown ? undefined : ''}
			style={{
				[side]: `clamp(${edge[0]}px, ${edge[1]}vw, ${edge[2]}px)`,
				top,
				'--tilt': `${tilt}deg`
			}}
			onPointerDown={grab}
			onPointerMove={drag}
			onPointerUp={drop}
			onPointerCancel={drop}
		>
			<img
				src={`/stickers/${name}.svg`}
				alt=""
				width={width}
				height={height}
				loading="lazy"
				draggable={false}
			/>
		</div>
	);
}
