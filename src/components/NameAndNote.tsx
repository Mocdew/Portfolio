/** What most lists are made of: a name on the left, a date or a few words on the right. */
export function NameAndNote({ name, note }: { name: string; note: string }) {
	return (
		<div className="grid gap-1 md:grid-cols-[minmax(0,1fr)_auto] md:gap-4">
			<h3 className="font-semibold text-fg">{name}</h3>{' '}
			<p className="text-[12.48px] text-dim">{note}</p>
		</div>
	);
}
