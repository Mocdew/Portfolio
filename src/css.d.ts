import 'react';

// Allow custom properties such as `--d` in style={{ }}.
declare module 'react' {
	interface CSSProperties {
		[name: `--${string}`]: string | number | undefined;
	}
}
