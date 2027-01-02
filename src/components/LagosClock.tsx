'use client';

import { useSyncExternalStore } from 'react';

const everyHalfMinute = (notify: () => void) => {
	const timer = setInterval(notify, 30_000);
	return () => clearInterval(timer);
};
const clock = new Intl.DateTimeFormat('en-US', {
	hour: '2-digit',
	minute: '2-digit',
	timeZone: 'Africa/Lagos'
});

/** ", 10:10 AM": what time it is for me. Left out of the prerendered page, which can't know. */
export function LagosClock() {
	const time = useSyncExternalStore(
		everyHalfMinute,
		() => clock.format(new Date()),
		() => ''
	);
	return time && <>, {time}</>;
}
