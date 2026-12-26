// The O of the signature (Hurricane's outline, thickened so it holds up small) over its slate
// underline. The same drawing is in app/icon.svg, app/apple-icon.png and public/logo.svg.
export function Logo({ size = 40, className }: { size?: number; className?: string }) {
	return (
		<svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className={className}>
			<path
				d="M19.6 45Q9.21 45 9.21 34.55Q9.21 30.91 10.67 27.5Q12.13 24.09 14.47 20.97Q16.81 17.86 19.53 15.13Q22.26 12.4 24.79 10.19Q21.61 11.3 18.66 13.15Q15.7 15 13.17 17.27Q12.58 17.79 12.13 17.79Q11.74 17.79 11.74 17.34Q11.74 16.95 12.13 16.36Q14.86 12.73 19.05 10.19Q23.23 7.66 28.04 6.33Q32.84 5 37.26 5Q40.51 5 43.62 5.78Q46.74 6.56 49.27 8.21Q51.81 9.87 53.3 12.53Q54.79 15.19 54.79 18.9Q54.79 22.4 53.07 25.68Q51.35 28.96 48.43 31.88Q45.51 34.81 41.84 37.21Q38.17 39.61 34.21 41.36Q30.25 43.12 26.48 44.06Q22.71 45 19.6 45ZM19.08 42.86Q22.71 42.86 27.1 41.36Q31.48 39.87 35.8 37.24Q40.12 34.61 43.75 31.17Q47.39 27.73 49.56 23.86Q51.74 20 51.74 16.04Q51.74 13.38 50.51 11.62Q49.27 9.87 47.29 8.86Q45.31 7.86 42.97 7.44Q40.64 7.01 38.49 7.01Q36.16 7.01 33.85 7.37Q31.55 7.73 29.27 8.44Q29.86 8.51 30.7 8.83Q31.55 9.16 32.19 9.68Q32.84 10.19 32.84 10.97Q32.84 11.56 32.13 11.82Q29.73 12.6 26.94 14.35Q24.14 16.1 21.42 18.54Q18.69 20.97 16.45 23.83Q14.21 26.69 12.84 29.61Q11.48 32.53 11.48 35.19Q11.48 42.86 19.08 42.86Z"
				fill="currentColor"
				stroke="currentColor"
				strokeWidth="1.4"
				strokeLinejoin="round"
			/>
			<path
				d="M11 56.2C22 53.4 38 52.6 53 54.4"
				fill="none"
				stroke="var(--color-signal)"
				strokeWidth="3.6"
				strokeLinecap="round"
			/>
		</svg>
	);
}
