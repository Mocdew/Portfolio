import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { caseStudyHref, homeProjects, projects } from '../src/lib/data/projects';

test('home page shows the name, every project and no console errors', async ({ page }) => {
	const errors: string[] = [];
	page.on('console', (msg) => {
		// Vercel serves the analytics scripts only in deployments, so they 404 in local preview.
		if (msg.type() === 'error' && !msg.location().url.includes('/_vercel/')) {
			errors.push(msg.text());
		}
	});

	await page.goto('/');
	await expect(page.getByRole('heading', { level: 1 })).toContainText('Olumide Erinfolami');
	await expect(page.locator('#projects article')).toHaveCount(homeProjects.length);
	expect(errors).toEqual([]);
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

test('home, CV and blog pages do not scroll sideways on a phone', async ({ page }) => {
	await page.setViewportSize({ width: 375, height: 812 });
	for (const path of [
		'/',
		'/cv',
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

test('the experience entry jumps to its project card, clear of the sticky header', async ({
	page
}) => {
	await page.goto('/');
	await page
		.locator('#experience')
		.getByRole('link', { name: /See the project/ })
		.click();
	await expect(page).toHaveURL(/\/#recoup$/);
	const card = page.locator('#recoup');
	const header = (await page.getByRole('banner').boundingBox())!;
	// The card comes to rest with its top edge just below the header, not under it. A smooth scroll
	// can read the same twice while still moving, so the resting place has to be right as well.
	let previous: number | undefined;
	await expect
		.poll(async () => {
			const { y } = (await card.boundingBox())!;
			const still = y === previous;
			previous = y;
			return still && y >= header.y + header.height && y < 120;
		})
		.toBe(true);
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
	await expect(page).toHaveURL(/\/#credipulse$/);
	await expect(page.locator('#credipulse')).toBeInViewport();
});

test('jumping to a project the filter is hiding clears the filter', async ({ page }) => {
	await page.goto('/');
	const cards = page.locator('#projects article');
	await expect(async () => {
		await page.getByRole('button', { name: /^Financial crime/ }).click();
		await expect(cards).toHaveCount(1, { timeout: 1000 });
	}).toPass();
	await page.keyboard.press('ControlOrMeta+k');
	await page.getByRole('combobox', { name: /search/i }).fill('CrediPulse');
	await page.keyboard.press('Enter');
	await expect(cards).toHaveCount(homeProjects.length);
	await expect(page.locator('#credipulse')).toBeInViewport();
});

test('the site header stays on screen and marks the current section', async ({ page }) => {
	await page.goto('/blog/store-ratio-beat-boosting');
	const header = page.getByRole('banner');
	const nav = header.getByRole('navigation', { name: 'Site' });
	await expect(nav.getByRole('link', { name: 'Blog' })).toHaveAttribute('aria-current', 'true');
	await page.mouse.wheel(0, 2000);
	await expect(header).toBeInViewport();
	await nav.getByRole('link', { name: 'CV' }).click();
	await expect(page).toHaveURL(/\/cv$/);
	await expect(nav.getByRole('link', { name: 'CV' })).toHaveAttribute('aria-current', 'page');
	await header.getByRole('link', { name: 'Olumide Erinfolami' }).click();
	await expect(page).toHaveURL(/\/$/);
});

test('on a phone the header menu button opens the quick menu', async ({ page }) => {
	await page.setViewportSize({ width: 375, height: 812 });
	await page.goto('/projects/recoup');
	const header = page.getByRole('banner');
	await expect(header.getByRole('navigation', { name: 'Site' })).toBeHidden();
	const search = page.getByRole('combobox', { name: /search/i });
	// The button works once the page has hydrated, so retry until the palette is open.
	await expect(async () => {
		if (!(await page.locator('dialog[open]').count()))
			await header.getByRole('button', { name: 'Open the quick menu' }).click();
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
	'/cv',
	'/why-hire-me',
	'/blog',
	'/blog/store-ratio-beat-boosting',
	'/blog/the-naira-staircase',
	...projects.filter((p) => p.caseStudy).map(caseStudyHref)
];

for (const theme of ['light', 'dark'] as const) {
	for (const path of pages) {
		test(`${path} has no axe accessibility violations (${theme})`, async ({ page }) => {
			// Light is the default; a saved choice is how a visitor gets dark.
			if (theme === 'dark') await page.addInitScript(() => localStorage.setItem('theme', 'dark'));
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

test('the Start here section and DSN project card link to their write-ups', async ({ page }) => {
	await page.goto('/');
	const startHere = page.getByRole('region', { name: 'Start here' });
	await expect(startHere.getByRole('link', { name: /Can I borrow/ })).toHaveAttribute(
		'href',
		'/projects/can-i-borrow'
	);
	await expect(startHere.getByRole('link', { name: /Recoup/ })).toContainText(/simulation/i);
	await startHere.getByRole('link', { name: /Recoup/ }).click();
	await expect(page.getByRole('heading', { level: 1, name: 'Recoup' })).toBeVisible();
	await page.goto('/');
	// A case study card's title opens the case study as well.
	for (const p of projects.filter((p) => p.caseStudy)) {
		await expect(
			page.locator(`#${p.slug}`).getByRole('heading', { level: 3 }).getByRole('link')
		).toHaveAttribute('href', caseStudyHref(p));
	}
	await page
		.locator('#dsn-hackathon')
		.getByRole('link', { name: /case study/i })
		.click();
	await expect(page.getByRole('heading', { level: 1, name: 'DSN Hackathon 2026' })).toBeVisible();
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
	// Without this, axe can measure the card preview's text while it is still fading in.
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/');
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

test('light is the default, whatever the system prefers', async ({ page }) => {
	await page.emulateMedia({ colorScheme: 'dark' });
	await page.goto('/');
	await expect(page.locator('html')).not.toHaveAttribute('data-theme');
	await expect(page.getByRole('button', { name: 'Light theme' })).toHaveAttribute(
		'aria-pressed',
		'true'
	);
});

test('a picked theme survives a reload', async ({ page }) => {
	const html = page.locator('html');
	await page.goto('/');
	await page.getByRole('button', { name: 'Dark theme' }).click();
	await expect(html).toHaveAttribute('data-theme', 'dark');
	await page.reload();
	await expect(html).toHaveAttribute('data-theme', 'dark');
	await expect(page.getByRole('button', { name: 'Dark theme' })).toHaveAttribute(
		'aria-pressed',
		'true'
	);
	await page.getByRole('button', { name: 'Light theme' }).click();
	await expect(html).not.toHaveAttribute('data-theme');
	await page.reload();
	await expect(html).not.toHaveAttribute('data-theme');
});

test('system theme follows the operating system', async ({ page }) => {
	const html = page.locator('html');
	await page.emulateMedia({ colorScheme: 'dark' });
	await page.goto('/');
	await page.getByRole('button', { name: 'Match system theme' }).click();
	await expect(html).toHaveAttribute('data-theme', 'dark');
	await page.emulateMedia({ colorScheme: 'light' });
	await expect(html).not.toHaveAttribute('data-theme');
	await page.emulateMedia({ colorScheme: 'dark' });
	await page.reload();
	await expect(html).toHaveAttribute('data-theme', 'dark');
});

test('the blog lists posts, opens one with highlighted code and links to the next', async ({
	page
}) => {
	await page.goto('/');
	await page.getByRole('link', { name: 'Blog', exact: true }).click();
	await expect(page).toHaveURL(/\/blog$/);
	await expect(page.getByRole('heading', { level: 1, name: 'Blog' })).toBeVisible();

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
