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
		<figure className="my-8 rounded-lg border border-hairline bg-card p-4 sm:p-5">
			<figcaption className="mb-4 font-semibold text-fg">{caption}</figcaption>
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
							<span className="h-2 flex-1 overflow-hidden rounded-full bg-panel" aria-hidden="true">
								<span
									className={`block h-full rounded-full ${row.highlight ? 'bg-accent' : 'bg-dim'}`}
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
