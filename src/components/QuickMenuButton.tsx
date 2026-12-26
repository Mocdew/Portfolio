'use client';

import type { ComponentProps } from 'react';
import { paletteOpen } from '@/lib/ui';

/** A button that opens the command palette. */
export function QuickMenuButton(props: Omit<ComponentProps<'button'>, 'type' | 'onClick'>) {
	return <button {...props} type="button" onClick={() => paletteOpen.set(true)} />;
}
