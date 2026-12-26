export function SectionHeading({ id, title, meta }: { id: string; title: string; meta?: string }) {
	return (
		<h2
			id={`${id}-heading`}
			className="group mb-7 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[2rem] leading-[1.05] font-bold tracking-[-0.04em] text-balance text-fg sm:text-[2.75rem]"
		>
			<span className="relative">
				<a
					href={`#${id}`}
					className="absolute top-1 -left-7 hidden text-xl font-normal text-dim opacity-0 transition-opacity group-hover:opacity-100 hover:text-accent focus-visible:opacity-100 sm:block"
					aria-label={`Link to ${title}`}
				>
					#
				</a>
				{title}
			</span>{' '}
			{meta && (
				<span className="font-mono text-sm font-normal tracking-normal text-dim tabular-nums">
					{meta}
				</span>
			)}
		</h2>
	);
}
