'use client';

import { useHydrated } from '@/lib/ui';

/** The visited path. Empty in the prerendered 404 page, which is shared by every unknown URL. */
export function CurrentPath() {
	return useHydrated() ? location.pathname : null;
}
