/** Tools and skills: a ruled row for each group, with its items as pills. */
export function PillRows({ groups }: { groups: { group: string; items: string[] }[] }) {
	return (
		<div className="grid gap-0.5">
			{groups.map(({ group, items }) => (
				<div
					key={group}
					className="grid gap-1 border-t border-hairline py-2 md:grid-cols-[104px_minmax(0,1fr)] md:gap-4"
				>
					<h3 className="whitespace-nowrap text-dim">{group}</h3>
					<ul className="flex flex-wrap gap-1.5">
						{items.map((item) => (
							<li key={item} className="pill">
								{item}
							</li>
						))}
					</ul>
				</div>
			))}
		</div>
	);
}
