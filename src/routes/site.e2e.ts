import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { caseStudyHref, projects } from '../lib/data/projects';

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
	await expect(page.locator('#projects article')).toHaveCount(projects.length);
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

test('category filter narrows the project list and All restores it', async ({ page }) => {
	await page.goto('/');
	const forecasting = projects.filter((p) => p.category === 'Forecasting').length;
	await page.getByRole('button', { name: /^Forecasting/ }).click();
	await expect(page.locator('#projects article')).toHaveCount(forecasting);
	await page.getByRole('button', { name: /^All/ }).click();
	await expect(page.locator('#projects article')).toHaveCount(projects.length);
});

test('a link to a project the filter hides clears the filter', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('button', { name: /^Forecasting/ }).click();
	await expect(page.locator('#recoup')).toHaveCount(0);
	await page
		.locator('#experience')
		.getByRole('link', { name: /See the project/ })
		.click();
	await expect(page.locator('#recoup')).toBeInViewport();
	await expect(page.getByRole('button', { name: /^All/ })).toHaveAttribute('aria-pressed', 'true');
	await expect(page.locator('#projects article')).toHaveCount(projects.length);
	// Again with #recoup already in the URL, where SvelteKit does the scrolling instead.
	await page.getByRole('button', { name: /^Forecasting/ }).click();
	await page
		.locator('#experience')
		.getByRole('link', { name: /See the project/ })
		.click();
	await expect(page.locator('#recoup')).toBeInViewport();
});

test('the command palette can jump to a project the filter hides', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('button', { name: /^Payments/ }).click();
	await expect(page.locator('#credipulse')).toHaveCount(0);
	await page.keyboard.press('ControlOrMeta+k');
	await page.getByRole('combobox', { name: /search/i }).fill('CrediPulse');
	await page.keyboard.press('Enter');
	await expect(page).toHaveURL(/\/#credipulse$/);
	await expect(page.locator('#credipulse')).toBeInViewport();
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
	await expect(amount).toHaveAttribute('aria-valuetext', '₦1,000,000');
	await expect(result).toContainText('Flag for review');
	await walkthrough.locator('label').filter({ hasText: 'Steady income' }).click();
	await expect(amount).toHaveAttribute('aria-valuetext', '₦600,000');
	await expect(result).toContainText('Below review threshold');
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
