type Row = { label: string; value: number; highlight?: boolean; note?: string };

type Props = {
	rows: Row[];
	caption: string;
	format?: (v: number) => string;
	/** Scale ceiling; defaults to the largest value. */
	max?: number;
};

// Horizontal bars drawn with CSS. Values are printed next to each bar, so the chart reads
// the same to a screen reader as it does on screen.
export function BarChart({ rows, caption, format = String, max }: Props) {
	const top = max ?? Math.max(...rows.map((r) => r.value));
	return (
		<figure className="my-8 rounded-md border border-hairline bg-panel p-4 sm:p-5">
			<figcaption className="mb-4 font-sans text-sm text-fg">{caption}</figcaption>
			<ol className="space-y-3">
				{rows.map((row) => (
					<li
						key={row.label}
						className="grid gap-1 sm:grid-cols-[11rem_1fr] sm:items-center sm:gap-4"
					>
						<span className={`text-xs ${row.highlight ? 'text-fg' : 'text-muted'}`}>
							{row.label}
						</span>{' '}
						<span className="flex items-center gap-3">
							<span
								className="h-3 flex-1 overflow-hidden rounded-sm bg-hairline/50"
								aria-hidden="true"
							>
								<span
									className={`block h-full rounded-sm ${row.highlight ? 'bg-accent' : 'bg-muted/50'}`}
									style={{ width: `${Math.max(0, (row.value / top) * 100)}%` }}
								/>
							</span>{' '}
							<span
								className={`w-20 shrink-0 text-right text-xs tabular-nums ${row.highlight ? 'text-accent' : 'text-muted'}`}
							>
								{format(row.value)}
							</span>
						</span>{' '}
						{row.note && <span className="text-xs text-dim sm:col-start-2">{row.note}</span>}
					</li>
				))}
			</ol>
		</figure>
	);
}
