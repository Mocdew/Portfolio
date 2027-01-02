/** The heading of a case-study section. Styled, like the # on hover, in globals.css. */
export function SectionHeading({ id, title }: { id: string; title: string }) {
	return (
		<h2 id={`${id}-heading`}>
			<a href={`#${id}`} className="anchor">
				{title}
			</a>
		</h2>
	);
}
