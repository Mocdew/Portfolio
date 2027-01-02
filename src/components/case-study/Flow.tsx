/** The steps of a pipeline, in order, one to a row. */
export function Flow({
	steps,
	caption
}: {
	steps: { title: string; body: string }[];
	caption: string;
}) {
	return (
		<figure className="my-8">
			<ol className="grid gap-0.5">
				{steps.map((step, i) => (
					<li
						key={step.title}
						className="grid gap-x-4 gap-y-1 border-t border-hairline py-2.5 sm:grid-cols-[120px_minmax(0,1fr)]"
					>
						<p className="font-semibold text-fg">
							<span className="mr-2 font-normal text-dim tabular-nums">{i + 1}</span>
							{step.title}
						</p>
						<p>{step.body}</p>
					</li>
				))}
			</ol>
			<figcaption className="mt-2.5 border-t border-hairline pt-3 text-[12.48px] text-dim">
				{caption}
			</figcaption>
		</figure>
	);
}
