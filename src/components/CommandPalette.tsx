'use client';

import { useRouter } from 'next/navigation';
import {
	Fragment,
	useEffect,
	useRef,
	useState,
	type KeyboardEvent as ReactKeyboardEvent
} from 'react';
import { caseStudyHref, mainProjects, projects } from '@/lib/data/projects';
import { site } from '@/lib/data/site';
import { copy, jumpTo, paletteOpen, setTheme, useStore } from '@/lib/ui';
import styles from './CommandPalette.module.css';

type Command = { id: string; group: string; label: string; hint?: string; run: () => void };

const external = (url: string) => () => window.open(url, '_blank', 'noopener');

const buildCommands = (goto: (href: string) => void): Command[] => [
	...[
		['work', 'Selected work'],
		['toolkit', 'Toolkit'],
		['experience', 'Experience']
	].map(([id, label]) => ({
		id: `go-${id}`,
		group: 'Go to',
		label,
		run: () => goto(`/#${id}`)
	})),
	{
		id: 'go-projects',
		group: 'Go to',
		label: 'All projects',
		hint: 'What each one does and how it works',
		run: () => goto('/projects')
	},
	{
		id: 'go-why',
		group: 'Go to',
		label: 'Why hire me',
		run: () => goto('/why-hire-me')
	},
	{
		id: 'go-cv',
		group: 'Go to',
		label: 'CV',
		hint: 'Résumé, experience and selected projects',
		run: () => goto('/cv')
	},
	{
		id: 'go-blog',
		group: 'Go to',
		label: 'Writing',
		hint: 'All blog posts',
		run: () => goto('/blog')
	},
	...projects
		.filter((p) => p.caseStudy)
		.map((p) => ({
			id: `case-${p.slug}`,
			group: 'Case studies',
			label: p.title,
			hint: p.hook,
			run: () => goto(caseStudyHref(p))
		})),
	...mainProjects.map((p) => ({
		id: `project-${p.slug}`,
		group: 'Projects',
		label: p.title,
		hint: p.category,
		run: () => goto(`/projects#${p.slug}`)
	})),
	{
		id: 'email',
		group: 'Actions',
		label: 'Email me',
		run: () => location.assign(`mailto:${site.email}`)
	},
	{
		id: 'copy-email',
		group: 'Actions',
		label: 'Copy email address',
		hint: site.email,
		run: () => copy(site.email, 'Email address')
	},
	...(site.resume
		? [{ id: 'resume', group: 'Actions', label: 'Open résumé (PDF)', run: external(site.resume) }]
		: []),
	{ id: 'theme-light', group: 'Actions', label: 'Light theme', run: () => setTheme('light') },
	{ id: 'theme-dark', group: 'Actions', label: 'Dark theme', run: () => setTheme('dark') },
	{
		id: 'theme-system',
		group: 'Actions',
		label: 'Match system theme',
		run: () => setTheme('system')
	},
	{ id: 'github', group: 'Actions', label: 'GitHub', run: external(site.socials.github) },
	{ id: 'linkedin', group: 'Actions', label: 'LinkedIn', run: external(site.socials.linkedin) }
];

function matching(commands: Command[], query: string) {
	const q = query.trim().toLowerCase();
	return commands.filter((c) => `${c.label} ${c.group} ${c.hint ?? ''}`.toLowerCase().includes(q));
}

function onWindowKey(e: KeyboardEvent) {
	if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
		e.preventDefault();
		paletteOpen.set(!paletteOpen.get());
	} else if (e.key === '/' && !paletteOpen.get()) {
		const target = e.target as HTMLElement;
		if (target.closest('input, textarea, [contenteditable="true"]')) return;
		e.preventDefault();
		paletteOpen.set(true);
	}
}

export function CommandPalette() {
	const router = useRouter();
	const open = useStore(paletteOpen);
	const dialog = useRef<HTMLDialogElement>(null);
	const input = useRef<HTMLInputElement>(null);
	const [query, setQuery] = useState('');
	const [active, setActive] = useState(0);

	const commands = buildCommands((href) => {
		const [path, id] = href.split('#');
		if (id && path === location.pathname) jumpTo(id);
		else router.push(href);
	});
	const results = matching(commands, query);

	useEffect(() => {
		addEventListener('keydown', onWindowKey);
		return () => removeEventListener('keydown', onWindowKey);
	}, []);

	useEffect(() => {
		if (open && !dialog.current?.open) {
			dialog.current?.showModal();
			input.current?.focus();
		} else if (!open) {
			dialog.current?.close();
		}
	}, [open]);

	function reset() {
		paletteOpen.set(false);
		search('');
		setActive(0);
	}

	function search(text: string) {
		setQuery(text);
		// Keep the highlighted row valid as the list narrows.
		const count = matching(commands, text).length;
		setActive((i) => Math.min(i, Math.max(0, count - 1)));
	}

	function run(command: Command) {
		// Close first: closing returns focus to the page, which must not undo the command's scroll.
		dialog.current?.close();
		command.run();
	}

	function onInputKey(e: ReactKeyboardEvent) {
		if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
			e.preventDefault();
			const step = e.key === 'ArrowDown' ? 1 : -1;
			const next = (active + step + results.length) % Math.max(results.length, 1);
			setActive(next);
			document.getElementById(`cmd-${results[next]?.id}`)?.scrollIntoView({ block: 'nearest' });
		} else if (e.key === 'Enter' && results[active]) {
			e.preventDefault();
			run(results[active]);
		}
	}

	return (
		<dialog
			ref={dialog}
			aria-label="Command menu"
			onClose={reset}
			onClick={(e) => {
				// A click on the backdrop lands on the dialog element itself.
				if (e.target === dialog.current) paletteOpen.set(false);
			}}
			className={`${styles.palette} mx-auto mt-[12vh] w-[calc(100%-2rem)] max-w-lg overflow-hidden rounded-2xl border border-hairline bg-bg p-0 text-fg shadow-[0_24px_80px_-20px_rgb(0_0_0/0.45)]`}
		>
			<div className="flex items-center gap-3 border-b border-hairline px-4">
				<svg
					className="h-4 w-4 shrink-0 text-dim"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					strokeWidth="2"
					strokeLinecap="round"
					aria-hidden="true"
				>
					<circle cx="11" cy="11" r="7" />
					<path d="m20 20-3.5-3.5" />
				</svg>
				<input
					ref={input}
					value={query}
					onChange={(e) => search(e.target.value)}
					onKeyDown={onInputKey}
					type="text"
					role="combobox"
					aria-expanded="true"
					aria-controls="cmd-list"
					aria-activedescendant={results[active] ? `cmd-${results[active].id}` : undefined}
					aria-autocomplete="list"
					aria-label="Search pages, projects and actions"
					placeholder="Jump to a project, copy my email…"
					autoComplete="off"
					spellCheck="false"
					className="w-full bg-transparent py-4 text-[0.95rem] outline-none placeholder:text-dim"
				/>
				<kbd className="rounded border border-hairline px-1.5 py-0.5 text-xs text-dim">esc</kbd>
			</div>
			<ul
				id="cmd-list"
				role="listbox"
				aria-label="Results"
				className="max-h-[50vh] overflow-y-auto p-2"
			>
				{results.map((command, i) => (
					<Fragment key={command.id}>
						{(i === 0 || results[i - 1].group !== command.group) && (
							<li role="presentation" className="px-2 pt-3 pb-1 text-xs font-medium text-dim">
								{command.group}
							</li>
						)}
						{/* Options are driven from the search box (aria-activedescendant), so they take no focus. */}
						<li
							id={`cmd-${command.id}`}
							role="option"
							aria-selected={i === active}
							className={`flex cursor-pointer items-baseline gap-3 rounded-lg px-2.5 py-2 text-sm ${i === active ? 'bg-panel text-fg' : 'text-muted'}`}
							onClick={() => run(command)}
							onMouseMove={() => setActive(i)}
						>
							<span className="truncate">{command.label}</span>{' '}
							{command.hint && (
								<span className="ml-auto truncate font-sans text-xs text-dim">{command.hint}</span>
							)}
						</li>
					</Fragment>
				))}
			</ul>
			{!results.length && (
				<p className="px-4 pb-6 text-center text-sm text-dim">No matches for “{query}”.</p>
			)}
			<p className="flex gap-4 border-t border-hairline px-4 py-2 text-xs text-dim">
				<span>
					<kbd>↑</kbd>
					<kbd>↓</kbd> move
				</span>{' '}
				<span>
					<kbd>↵</kbd> open
				</span>{' '}
				<span className="ml-auto">
					<kbd>⌘K</kbd> or <kbd>/</kbd> anywhere
				</span>
			</p>
		</dialog>
	);
}
