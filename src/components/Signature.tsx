'use client';

import { useEffect, useState } from 'react';
import styles from './Signature.module.css';

let signedThisVisit = false;

// The name signs itself once per visit: a left-to-right wipe at pen speed, then the slate
// underline strokes in. Coming back to the home page later in the visit shows it already signed.
export function Signature({ name }: { name: string }) {
	const [animate] = useState(!signedThisVisit);
	useEffect(() => {
		signedThisVisit = true;
	}, []);

	return (
		<span className={`${styles.signature} ${animate ? styles.animate : ''}`} aria-hidden="true">
			<span className={styles.ink}>{name}</span>{' '}
			<svg
				className={styles.stroke}
				viewBox="0 0 600 12"
				preserveAspectRatio="none"
				focusable="false"
			>
				<path d="M3 9 C 140 5, 300 3, 450 5 S 575 8, 597 5" pathLength="1" />
			</svg>
		</span>
	);
}
