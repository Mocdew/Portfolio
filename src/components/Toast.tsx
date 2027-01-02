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
					className={`${styles.toast} rounded-full bg-fg px-4 py-2 font-medium text-bg shadow-[0_16px_34px_rgb(0_0_0/0.22)]`}
				>
					{message.ok && (
						<span className="mr-1.5" aria-hidden="true">
							✓
						</span>
					)}
					{message.text}
				</p>
			)}
		</div>
	);
}
