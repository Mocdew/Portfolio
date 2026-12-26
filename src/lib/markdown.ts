import type { Element } from 'hast';
import { toString } from 'hast-util-to-string';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeRaw from 'rehype-raw';
import rehypeSlug from 'rehype-slug';
import rehypeStringify from 'rehype-stringify';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import remarkSmartypants from 'remark-smartypants';
import { createHighlighter } from 'shiki';
import { unified } from 'unified';
import { SKIP, visit } from 'unist-util-visit';
import type { Root } from 'hast';

// Blog code blocks are highlighted at build time, so posts ship no highlighting JavaScript.
// Both themes are emitted as CSS variables; globals.css picks one to match the site theme.
// Add a language here before using it in a post; anything else renders as plain text.
const languages = ['python', 'sql', 'bash', 'typescript', 'json', 'yaml'];
const highlighter = createHighlighter({
	themes: ['github-light-default', 'github-dark-default'],
	langs: languages
});

function rehypeShiki() {
	return async (tree: Root) => {
		const shiki = await highlighter;
		visit(tree, 'element', (node, index, parent) => {
			const code = node.children[0] as Element | undefined;
			if (node.tagName !== 'pre' || code?.tagName !== 'code' || !parent) return;
			const lang = String((code.properties.className as string[] | undefined)?.[0] ?? '').replace(
				'language-',
				''
			);
			const { children } = shiki.codeToHast(toString(code).replace(/\n$/, ''), {
				lang: languages.includes(lang) ? lang : 'text',
				themes: { light: 'github-light-default', dark: 'github-dark-default' },
				defaultColor: false
			});
			parent.children.splice(index!, 1, children[0] as Element);
			return SKIP;
		});
	};
}

const processor = unified()
	.use(remarkParse)
	.use(remarkGfm)
	.use(remarkSmartypants)
	// Posts may contain raw HTML, such as <figure>. They are all written in this repo.
	.use(remarkRehype, { allowDangerousHtml: true })
	.use(rehypeRaw)
	.use(rehypeSlug)
	.use(rehypeAutolinkHeadings, { behavior: 'wrap', properties: { className: ['anchor'] } })
	.use(rehypeShiki)
	.use(rehypeStringify);

export const renderMarkdown = async (source: string) => String(await processor.process(source));
