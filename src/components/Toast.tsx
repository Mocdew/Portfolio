'use client';

import { toast, useStore } from '@/lib/ui';
import styles from './Toast.module.css';

export function Toast() {
	const message = useStore(toast);
	return (
		<div
			role="status"
			aria-live="polite"
			className="pointer-events-none fixed inset-x-0 bottom-6 z-[90] flex justify-center px-4"
		>
			{message && (
				<p
					className={`${styles.toast} rounded border border-hairline bg-panel px-4 py-2 text-sm text-fg shadow-lg shadow-black/50`}
				>
					{message.ok && (
						<span className="text-accent" aria-hidden="true">
							✓
						</span>
					)}
					{message.text}
				</p>
			)}
		</div>
	);
}
