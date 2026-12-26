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
		<section className="py-24">
			<p className="font-sign text-[7rem] leading-none text-fg" aria-hidden="true">
				{code}
			</p>
			<h1 className="mt-6 text-2xl font-semibold tracking-tight text-fg">{title}</h1>
			<p className="mt-2 text-muted">{children}</p>
			<Link
				href="/"
				className="mt-8 inline-flex min-h-11 items-center rounded-full bg-fg px-5 text-sm font-semibold text-bg"
			>
				Back home
			</Link>
		</section>
	);
}
