'use client';

import type { ReactNode } from 'react';
import { site } from '@/lib/data/site';
import { copy } from '@/lib/ui';

export function CopyEmailButton({
	className,
	children
}: {
	className?: string;
	children: ReactNode;
}) {
	return (
		<button type="button" onClick={() => copy(site.email, 'Email address')} className={className}>
			{children}
		</button>
	);
}
