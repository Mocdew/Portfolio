import styles from './Flow.module.css';

// A left-to-right pipeline on wide screens, top-to-bottom on phones.
export function Flow({
	steps,
	caption
}: {
	steps: { title: string; body: string }[];
	caption: string;
}) {
	return (
		<figure className="my-8">
			<ol
				className={`${styles.flow} grid gap-2 sm:gap-0`}
				style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}
			>
				{steps.map((step, i) => (
					<li key={step.title} className="relative flex flex-col sm:flex-row">
						<div className="flex-1 rounded-md border border-hairline bg-panel p-3">
							<p className="text-xs text-dim tabular-nums">{String(i + 1).padStart(2, '0')}</p>
							<p className="mt-1 text-sm font-semibold text-fg">{step.title}</p>
							<p className="mt-1 font-sans text-xs leading-relaxed text-muted">{step.body}</p>
						</div>
						{i < steps.length - 1 && (
							<span
								className="flex items-center justify-center py-1 text-dim sm:w-5 sm:py-0"
								aria-hidden="true"
							>
								<span className="sm:hidden">↓</span>
								<span className="hidden sm:inline">→</span>
							</span>
						)}
					</li>
				))}
			</ol>
			<figcaption className="mt-3 text-xs text-dim">{caption}</figcaption>
		</figure>
	);
}
