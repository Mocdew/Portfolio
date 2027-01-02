import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { cards } from '../src/lib/data/home';
import { caseStudyHref, findProject, projectHref, projects } from '../src/lib/data/projects';

test('home page shows the name, the work cards and no console errors', async ({ page }) => {
	const errors: string[] = [];
	page.on('console', (msg) => {
		// Vercel serves the analytics scripts only in deployments, so they 404 in local preview.
		if (msg.type() === 'error' && !msg.location().url.includes('/_vercel/')) {
			errors.push(msg.text());
		}
	});

	await page.goto('/');
	await expect(page.getByRole('heading', { level: 1 })).toContainText('Olumide Erinfolami');
	const shown = cards.filter((card) => card.views.includes('all'));
	await expect(page.locator('#work li')).toHaveCount(shown.length);
	// Each card opens its case study or post, or else its place on the projects page.
	for (const card of shown) {
		const project = findProject(card.slug);
		await expect(
			page.locator('#work').getByRole('link', { name: `${card.stat} ${project.title}` })
		).toHaveAttribute('href', card.href ?? projectHref(project));
	}
	expect(errors).toEqual([]);
});

test('the switch on the home page narrows it to one line of work', async ({ page }) => {
	await page.goto('/');
	const work = page.locator('#work li');
	const all = await work.count();
	await page.getByRole('button', { name: 'Credit', exact: true }).click();
	await expect(work).toHaveCount(cards.filter((card) => card.views.includes('credit')).length);
	await expect(page.locator('#toolkit')).not.toContainText('Docker');
	await expect(page.getByText('In credit, I work out who can safely borrow')).toBeVisible();
	await page.getByRole('button', { name: 'All', exact: true }).click();
	await expect(work).toHaveCount(all);
	await expect(page.locator('#toolkit')).toContainText('Docker');
});

test('a card that is half off the screen comes into view when you tab to it', async ({ page }) => {
	await page.goto('/');
	const links = page.locator('#work li a');
	await page.getByRole('button', { name: 'Next projects' }).focus();
	for (let i = 0; i < (await links.count()); i++) {
		await page.keyboard.press('Tab');
		await expect(links.nth(i)).toBeFocused();
		await expect(links.nth(i)).toBeInViewport({ ratio: 1 });
	}
});

test('the naira player counts through the months and can be stopped', async ({ page }) => {
	await page.goto('/');
	const player = page.getByRole('region', { name: 'the naira, as music' });
	await player.getByRole('button', { name: /^Play the naira/ }).click();
	await expect(player).toContainText('Now playing');
	await expect(player).toContainText(/19\d\d: \$1 = ₦/);
	await player.getByRole('button', { name: 'Stop' }).click();
	await expect(player).toContainText('Not playing');
});

test('the projects page lists every project', async ({ page }) => {
	await page.goto('/projects');
	await expect(page.getByRole('heading', { level: 1, name: 'Projects' })).toBeVisible();
	await expect(page.locator('main article')).toHaveCount(projects.length);
});

test('CV page shows experience and selected work and serves the résumé PDF', async ({
	page,
	request
}) => {
	await page.goto('/');
	await page.getByRole('link', { name: 'CV', exact: true }).click();
	await expect(page).toHaveURL(/\/cv$/);
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('Olumide Erinfolami');
	await expect(page.getByRole('heading', { name: 'Experience' })).toBeVisible();
	await expect(page.getByRole('link', { name: 'DSN Hackathon 2026 case study' })).toHaveAttribute(
		'href',
		'/projects/dsn-hackathon'
	);
	const href = await page.getByRole('link', { name: 'Download PDF' }).getAttribute('href');
	const res = await request.get(href!);
	expect(res.status()).toBe(200);
	expect(res.headers()['content-type']).toContain('application/pdf');
});

test('why-hire-me page links directly to case studies', async ({ page }) => {
	await page.goto('/why-hire-me');
	await expect(page.getByRole('heading', { level: 1, name: 'Why hire me' })).toBeVisible();
	await page.getByRole('link', { name: 'Read the Can I borrow.ai case study' }).click();
	await expect(page).toHaveURL(/\/projects\/can-i-borrow$/);
});

test('pages do not scroll sideways on a phone', async ({ page }) => {
	await page.setViewportSize({ width: 375, height: 812 });
	for (const path of [
		'/',
		'/projects',
		'/projects/recoup',
		'/cv',
		'/why-hire-me',
		'/blog',
		'/blog/store-ratio-beat-boosting',
		'/blog/the-naira-staircase'
	]) {
		await page.goto(path);
		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth - document.documentElement.clientWidth
		);
		expect(overflow, path).toBeLessThanOrEqual(0);
	}
});

test('unknown routes show the 404 page', async ({ page }) => {
	const res = await page.goto('/does-not-exist');
	expect(res?.status()).toBe(404);
	await expect(page.getByText('no such file or directory')).toBeVisible();
});

test('links to a project on the old home page still find it', async ({ page }) => {
	// LendTrial used to be called Limit Rehearsal.
	for (const [old, slug] of [
		['sentinel', 'sentinel'],
		['limit-rehearsal', 'lendtrial']
	]) {
		await page.goto(`/#${old}`);
		await expect(page).toHaveURL(new RegExp(`/projects#${slug}$`));
		await expect(page.locator(`#${slug}`).getByRole('heading', { level: 3 })).toBeInViewport();
	}
});

test('the command palette jumps to a project card', async ({ page }) => {
	await page.goto('/');
	const search = page.getByRole('combobox', { name: /search/i });
	// The shortcut listener attaches on hydration, so retry until the palette is open.
	await expect(async () => {
		if (!(await page.locator('dialog[open]').count())) await page.keyboard.press('ControlOrMeta+k');
		await expect(search).toBeFocused({ timeout: 1000 });
	}).toPass();
	await search.fill('CrediPulse');
	await page.keyboard.press('Enter');
	await expect(page).toHaveURL(/\/projects#credipulse$/);
	await expect(page.locator('#credipulse')).toBeInViewport();
});

test('jumping to a project the filter is hiding clears the filter', async ({ page }) => {
	await page.goto('/projects');
	const entries = page.locator('main article');
	await page.getByRole('button', { name: /^Financial crime/ }).click();
	await expect(entries).toHaveCount(1);
	await page.keyboard.press('ControlOrMeta+k');
	await page.getByRole('combobox', { name: /search/i }).fill('CrediPulse');
	await page.keyboard.press('Enter');
	await expect(entries).toHaveCount(projects.length);
	await expect(page.locator('#credipulse')).toBeInViewport();
});

test('the site header marks the current section and leads home', async ({ page }) => {
	await page.goto('/projects/recoup');
	const header = page.getByRole('banner');
	const nav = header.getByRole('navigation', { name: 'Main' });
	await expect(nav.getByRole('link', { name: 'Work' })).toHaveAttribute('aria-current', 'true');
	await page.goto('/blog/store-ratio-beat-boosting');
	await expect(nav.getByRole('link', { name: 'Writing' })).toHaveAttribute('aria-current', 'true');
	await nav.getByRole('link', { name: 'CV' }).click();
	await expect(page).toHaveURL(/\/cv$/);
	await expect(nav.getByRole('link', { name: 'CV' })).toHaveAttribute('aria-current', 'page');
	await header.getByRole('link', { name: 'Olumide Erinfolami, home' }).click();
	await expect(page).toHaveURL(/\/$/);
	// Next scrolls a new page to its outermost elements, which must not hide the header. Waiting for
	// the cards means the page has changed, and for the scroll to settle means it has come to rest.
	await expect(page.locator('#work')).toBeVisible();
	await page.waitForTimeout(1000);
	expect(await page.evaluate(() => scrollY)).toBe(0);
});

test('the footer button opens the quick menu on a phone', async ({ page }) => {
	await page.setViewportSize({ width: 375, height: 812 });
	await page.goto('/projects/recoup');
	const search = page.getByRole('combobox', { name: /search/i });
	// The button works once the page has hydrated, so retry until the palette is open.
	await expect(async () => {
		if (!(await page.locator('dialog[open]').count()))
			await page.getByRole('button', { name: /^Quick menu/ }).click();
		await expect(search).toBeFocused({ timeout: 1000 });
	}).toPass();
});

test('social preview image is declared and served', async ({ page, request }) => {
	await page.goto('/');
	const og = await page.locator('meta[property="og:image"]').getAttribute('content');
	const res = await request.get(new URL(og!).pathname);
	expect(res.status()).toBe(200);
	expect(res.headers()['content-type']).toContain('image/png');
});

const pages = [
	'/',
	'/projects',
	'/cv',
	'/why-hire-me',
	'/blog',
	'/blog/store-ratio-beat-boosting',
	'/blog/the-naira-staircase',
	...projects.filter((p) => p.caseStudy).map(caseStudyHref)
];

for (const theme of ['dark', 'light'] as const) {
	for (const path of pages) {
		test(`${path} has no axe accessibility violations (${theme})`, async ({ page }) => {
			// Without this, axe can measure the header's text while it is still fading in.
			await page.emulateMedia({ reducedMotion: 'reduce' });
			// Dark is the default; a saved choice is how a visitor gets light.
			if (theme === 'light') await page.addInitScript(() => localStorage.setItem('theme', 'light'));
			await page.goto(path);
			const { violations } = await new AxeBuilder({ page }).analyze();
			expect(violations.map((v) => `${v.id}: ${v.nodes.length} × ${v.help}`)).toEqual([]);
		});
	}
}

test('command palette opens with the keyboard, searches and navigates', async ({ page }) => {
	await page.goto('/');
	const search = page.getByRole('combobox', { name: /search/i });
	// The shortcut listener attaches on hydration, so retry until the palette is open.
	await expect(async () => {
		if (!(await page.locator('dialog[open]').count())) await page.keyboard.press('ControlOrMeta+k');
		await expect(search).toBeFocused({ timeout: 1000 });
	}).toPass();
	const { violations } = await new AxeBuilder({ page }).include('dialog').analyze();
	expect(violations.map((v) => v.id)).toEqual([]);
	await search.fill('why hire');
	await page.keyboard.press('Enter');
	await expect(page).toHaveURL(/\/why-hire-me$/);
});

test('every case study opens from its entry and links back to it', async ({ page }) => {
	await page.goto('/projects');
	// Its title opens the case study, as well as the link under it.
	for (const p of projects.filter((p) => p.caseStudy)) {
		const entry = page.locator(`#${p.slug}`);
		await expect(entry.getByRole('heading', { level: 3 }).getByRole('link')).toHaveAttribute(
			'href',
			caseStudyHref(p)
		);
	}
	await page.locator('#dsn-hackathon').getByRole('link', { name: 'Read the case study' }).click();
	await expect(page.getByRole('heading', { level: 1, name: 'DSN Hackathon 2026' })).toBeVisible();
	await page.getByRole('link', { name: 'Back to projects' }).click();
	await expect(page).toHaveURL(/\/projects#dsn-hackathon$/);
	await expect(page.locator('#dsn-hackathon')).toBeInViewport();
});

test('the sample applicant what-if can cross the review threshold with the keyboard', async ({
	page
}) => {
	await page.goto('/projects/can-i-borrow');
	const walkthrough = page.locator('#try-it');
	const result = walkthrough.locator('[aria-live]');
	await expect(result).toContainText('Below review threshold');
	const amount = walkthrough.getByRole('slider', { name: 'Loan amount' });
	await expect(amount).toBeEnabled();
	await amount.press('ArrowRight');
	await expect(amount).toHaveAttribute('aria-valuetext', '$30,000');
	await expect(result).toContainText('Flag for review');
	await walkthrough.locator('label').filter({ hasText: 'Steady income' }).click();
	await expect(amount).toHaveAttribute('aria-valuetext', '$20,000');
	await expect(result).toContainText('Below review threshold');
});

test('the Recoup console specimen switches modes, scrubs the rollout gate and passes axe', async ({
	page
}) => {
	await page.goto('/projects/recoup');
	const specimen = page.locator('#try-it');
	await specimen.getByRole('button', { name: 'Rollout gate' }).click();
	const gateSlider = specimen.getByRole('slider', { name: 'Simulated rollout checkpoint' });
	await expect(gateSlider).toBeEnabled();
	await expect(specimen).toContainText('SWITCH');
	await gateSlider.press('ArrowLeft');
	await expect(gateSlider).toHaveAttribute('aria-valuetext', 'Day 35: HOLD');
	await expect(specimen).toContainText('HOLD');
	const { violations } = await new AxeBuilder({ page }).include('#try-it').analyze();
	expect(violations.map((v) => v.id)).toEqual([]);
});

test('inline project UI specimens open, respond to interaction and pass axe', async ({ page }) => {
	// Without this, axe can measure the preview's text while it is still fading in.
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/projects');
	const sentinel = page.locator('#sentinel');
	await sentinel.locator('summary', { hasText: 'Try interactive UI' }).click();
	await expect(sentinel).toContainText('Rank score 97/100');
	await sentinel.getByRole('button', { name: /Rules only/ }).click();
	await expect(sentinel).toContainText('Missed by static threshold');

	const credipulse = page.locator('#credipulse');
	await credipulse.locator('summary', { hasText: 'Try interactive UI' }).click();
	await expect(credipulse).toContainText('Approve');
	await credipulse.locator('label').filter({ hasText: 'Large ticket' }).click();
	await expect(credipulse).toContainText('Decline');

	const { violations } = await new AxeBuilder({ page })
		.include('#sentinel')
		.include('#credipulse')
		.analyze();
	expect(violations.map((v) => v.id)).toEqual([]);
});

test('dark is the default, whatever the system prefers', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'light' });
	await page.goto('/');
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
	await expect(page.getByRole('button', { name: 'Light theme' })).toHaveAttribute(
		'aria-pressed',
		'false'
	);
});

test('pages print in the light colours, even from the dark theme', async ({ page }) => {
	await page.goto('/cv');
	await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
	await page.emulateMedia({ media: 'print' });
	const name = page.getByRole('heading', { level: 1 });
	await expect(name).toHaveCSS('color', 'rgb(14, 14, 14)');
	await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(255, 255, 255)');
	// White words sit on the project colours, so a print without them would lose the words too.
	await expect(page.locator('body')).toHaveCSS('print-color-adjust', 'exact');
});

test('a picked theme survives a reload', async ({ page }) => {
	const html = page.locator('html');
	const button = page.getByRole('button', { name: 'Light theme' });
	await page.goto('/');
	await button.click();
	await expect(html).toHaveAttribute('data-theme', 'light');
	await page.reload();
	await expect(html).toHaveAttribute('data-theme', 'light');
	await expect(button).toHaveAttribute('aria-pressed', 'true');
	await button.click();
	await expect(html).toHaveAttribute('data-theme', 'dark');
	await page.reload();
	await expect(html).toHaveAttribute('data-theme', 'dark');
});

test('the quick menu can make the theme follow the operating system', async ({ page }) => {
	const html = page.locator('html');
	await page.emulateMedia({ colorScheme: 'light' });
	await page.goto('/');
	const search = page.getByRole('combobox', { name: /search/i });
	await expect(async () => {
		if (!(await page.locator('dialog[open]').count())) await page.keyboard.press('ControlOrMeta+k');
		await expect(search).toBeFocused({ timeout: 1000 });
	}).toPass();
	await search.fill('Match system theme');
	await page.keyboard.press('Enter');
	await expect(html).toHaveAttribute('data-theme', 'light');
	await page.emulateMedia({ colorScheme: 'dark' });
	await expect(html).toHaveAttribute('data-theme', 'dark');
	await page.emulateMedia({ colorScheme: 'light' });
	await page.reload();
	await expect(html).toHaveAttribute('data-theme', 'light');
});

test('the blog lists posts, opens one with highlighted code and links to the next', async ({
	page
}) => {
	await page.goto('/');
	await page.getByRole('link', { name: 'Writing', exact: true }).click();
	await expect(page).toHaveURL(/\/blog$/);
	await expect(page.getByRole('heading', { level: 1, name: 'Writing' })).toBeVisible();

	await page.getByRole('link', { name: 'A store ratio beat three tuned boosting models' }).click();
	await expect(page).toHaveURL(/\/blog\/store-ratio-beat-boosting$/);
	await expect(page.getByRole('heading', { level: 1 })).toHaveText(
		'A store ratio beat three tuned boosting models'
	);
	await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'article');
	// A post without its own preview image falls back to the site-wide card.
	await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', /\/og\.png$/);
	// Shiki colours tokens at build time.
	await expect(page.locator('pre.shiki span[style*="--shiki-light"]').first()).toBeAttached();
	await expect(page.getByRole('button', { name: 'Copy code' })).toHaveCount(1);

	await page
		.getByRole('navigation', { name: 'More posts' })
		.getByRole('link', { name: /Newer/ })
		.click();
	await expect(page.getByRole('heading', { level: 1 })).toHaveText(
		'Building a model that refuses to go live'
	);
});

test('the blog tag filter narrows the list', async ({ page }) => {
	await page.goto('/blog');
	const posts = page.locator('main article');
	const all = await posts.count();
	await page.getByRole('button', { name: 'mlops' }).click();
	await expect(posts).toHaveCount(1);
	await page.getByRole('button', { name: 'All' }).click();
	await expect(posts).toHaveCount(all);
});

test('a post with a preview image uses it for link previews', async ({ page, request }) => {
	await page.goto('/blog/the-naira-staircase');
	const og = await page.locator('meta[property="og:image"]').getAttribute('content');
	expect(og).toMatch(/\/blog\/the-naira-staircase\/preview\.png$/);
	await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute('content', og!);
	await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute(
		'content',
		/naira price of one US dollar/
	);
	const res = await request.get(new URL(og!).pathname);
	expect(res.status()).toBe(200);
	expect(res.headers()['content-type']).toContain('image/png');
});

test('the RSS feed lists every post', async ({ request }) => {
	const res = await request.get('/rss.xml');
	expect(res.status()).toBe(200);
	const xml = await res.text();
	expect(xml).toContain('/blog/store-ratio-beat-boosting</link>');
	expect(xml).toContain('/blog/a-model-that-refuses-to-go-live</link>');
	expect(xml).toContain('/blog/the-naira-staircase</link>');
});
