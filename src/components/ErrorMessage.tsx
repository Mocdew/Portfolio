import Link from 'next/link';
import type { ReactNode } from 'react';

export function ErrorMessage({
	code,
	title,
	children
}: {
	code: number;
	title: string;
	children: ReactNode;
}) {
	return (
		<>
			<p className="title" aria-hidden="true">
				{code}
			</p>
			<h1 className="mt-4 text-[21.6px] leading-7 font-semibold text-balance text-fg">{title}</h1>
			<p className="mt-3 mb-2.5 leading-[24.3px] text-dim">{children}</p>
			<Link href="/" className="link text-[15.2px]">
				Back home
			</Link>
		</>
	);
}
