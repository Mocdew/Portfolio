'use client';

import { useEffect, useRef } from 'react';
import { HEIGHT, startInk, stillInk, WIDTH } from '@/lib/ink';
import styles from './Ink.module.css';

/** A project's moving colours, filling whatever they are put in. */
export function Ink({ slug }: { slug: string }) {
	const ref = useRef<HTMLCanvasElement>(null);
	useEffect(() => startInk(ref.current!, slug), [slug]);

	return (
		<span className={styles.ink} style={{ background: stillInk(slug) }} aria-hidden="true">
			<canvas ref={ref} width={WIDTH} height={HEIGHT} />
		</span>
	);
}
