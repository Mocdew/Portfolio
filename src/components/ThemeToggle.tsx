'use client';

import { useEffect } from 'react';
import { setTheme, theme, useStore, watchTheme, type ThemeChoice } from '@/lib/ui';
import { Icon, type IconName } from './Icon';

const options: { value: ThemeChoice; label: string; icon: IconName }[] = [
	{ value: 'light', label: 'Light theme', icon: 'sun' },
	{ value: 'dark', label: 'Dark theme', icon: 'moon' },
	{ value: 'system', label: 'Match system theme', icon: 'monitor' }
];

export function ThemeToggle() {
	const choice = useStore(theme);
	useEffect(watchTheme, []);

	return (
		<div
			role="group"
			aria-label="Colour theme"
			className="inline-flex gap-0.5 rounded-full border border-hairline bg-bg/60 p-0.5"
		>
			{options.map((option) => (
				<button
					key={option.value}
					type="button"
					aria-pressed={choice === option.value}
					aria-label={option.label}
					title={option.label}
					onClick={() => setTheme(option.value)}
					className={`flex h-8 w-8 items-center justify-center rounded-full transition-colors duration-300 ${choice === option.value ? 'bg-panel text-fg shadow-sm' : 'text-dim hover:text-fg'}`}
				>
					<Icon name={option.icon} size={14} />
				</button>
			))}
		</div>
	);
}
