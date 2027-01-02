import { describe, expect, it } from 'vitest';
import { stillInk } from '@/lib/ink';
import { alsoBuilt, cards, tools, views } from './home';
import { projects } from './projects';
import { skills } from './site';

const project = (slug: string) => projects.find((p) => p.slug === slug);

describe('home page', () => {
	it('only shows projects that exist', () => {
		for (const { slug } of [...cards, ...alsoBuilt]) expect(project(slug), slug).toBeDefined();
	});

	it('has work to show in every view, and no project twice in one', () => {
		for (const { id } of views) {
			const slugs = cards.filter((card) => card.views.includes(id)).map((card) => card.slug);
			expect(slugs.length, id).toBeGreaterThan(0);
			expect(new Set(slugs).size, id).toBe(slugs.length);
		}
	});

	it('gives every card colours of its own', () => {
		const slugs = new Set(cards.map((card) => card.slug));
		expect(new Set([...slugs].map(stillInk)).size).toBe(slugs.size);
	});

	it('links every "also built" row to its code', () => {
		for (const { slug } of alsoBuilt) expect(project(slug)?.links.github, slug).toBeDefined();
	});

	it('only keeps tools that are in the toolkit', () => {
		const all = skills.flatMap((group) => group.items);
		for (const [view, kept] of Object.entries(tools)) {
			for (const tool of kept) expect(all, `${view}: ${tool}`).toContain(tool);
		}
	});
});
