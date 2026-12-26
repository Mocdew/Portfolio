import { useSyncExternalStore } from 'react';

// Small pieces of shared UI state: the toast message, whether the command palette is open,
// and the colour theme. They live outside React so any component can use them without a provider.

function createStore<T>(initial: T) {
	let value = initial;
	const listeners = new Set<() => void>();
	return {
		get: () => value,
		getInitial: () => initial,
		set(next: T) {
			value = next;
			listeners.forEach((notify) => notify());
		},
		subscribe(notify: () => void) {
			listeners.add(notify);
			return () => void listeners.delete(notify);
		}
	};
}

export const useStore = <T>(store: ReturnType<typeof createStore<T>>) =>
	useSyncExternalStore(store.subscribe, store.get, store.getInitial);

const never = () => () => {};
/** False in the prerendered HTML and during hydration, true afterwards. */
export const useHydrated = () =>
	useSyncExternalStore(
		never,
		() => true,
		() => false
	);

export const toast = createStore<{ text: string; ok: boolean } | null>(null);
let timer: ReturnType<typeof setTimeout> | undefined;

function showToast(text: string, ok = true) {
	toast.set({ text, ok });
	clearTimeout(timer);
	timer = setTimeout(() => toast.set(null), 2400);
}

export const paletteOpen = createStore(false);

/** Scrolls to an #anchor on the current page. Next's router doesn't fire `hashchange` when only the
 * hash changes, and the project filter listens for it, so this does. */
export function jumpTo(id: string) {
	history.pushState(null, '', `#${id}`);
	dispatchEvent(new Event('hashchange'));
	document.getElementById(id)?.scrollIntoView();
}

/** Copies text and confirms with a toast; falls back to showing the text if copying is blocked. */
export async function copy(text: string, what: string) {
	try {
		await navigator.clipboard.writeText(text);
		showToast(`${what} copied`);
	} catch {
		showToast(`Couldn't copy: ${text}`, false);
	}
}

export type ThemeChoice = 'light' | 'dark' | 'system';

const THEME_KEY = 'theme';
const DARK_QUERY = '(prefers-color-scheme: dark)';

/** The visitor's choice. Light is the default; the script in layout.tsx applies the choice before first paint. */
export const theme = createStore<ThemeChoice>('light');

function apply() {
	const dark =
		theme.get() === 'dark' || (theme.get() === 'system' && matchMedia(DARK_QUERY).matches);
	if (dark) document.documentElement.setAttribute('data-theme', 'dark');
	else document.documentElement.removeAttribute('data-theme');
	document
		.querySelector('meta[name="theme-color"]')
		?.setAttribute('content', dark ? '#121212' : '#ffffff');
}

export function setTheme(choice: ThemeChoice) {
	theme.set(choice);
	try {
		if (choice === 'light') localStorage.removeItem(THEME_KEY);
		else localStorage.setItem(THEME_KEY, choice);
	} catch {
		// Storage blocked: the choice still applies for this visit.
	}
	apply();
}

/** Reads the saved choice and keeps "system" in step with the OS. Call once, from an effect. */
export function watchTheme() {
	try {
		const saved = localStorage.getItem(THEME_KEY);
		if (saved === 'dark' || saved === 'system') theme.set(saved);
	} catch {
		// Storage blocked: stay on the default.
	}
	apply();
	const mq = matchMedia(DARK_QUERY);
	const onChange = () => theme.get() === 'system' && apply();
	mq.addEventListener('change', onChange);
	return () => mq.removeEventListener('change', onChange);
}
