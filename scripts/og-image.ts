// Renders public/og.png, the 1200×630 card shown when the site is shared on LinkedIn, X, etc.
// Run after changing the name, role or description:  pnpm og
// Uses Playwright's Chromium; set PW_CHANNEL=chrome (or msedge) to use an installed browser.
import { readFileSync } from 'node:fs';
import { chromium } from '@playwright/test';
import { site } from '../src/lib/data/site.ts';

const base64 = (path: string) => readFileSync(path).toString('base64');
const geist = base64('node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2');
const hurricane = base64('src/assets/fonts/hurricane-400-latin.woff2');
const icon = base64('src/app/icon.svg');

const escape = (s: string) =>
	s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

// The same page as the site: white paper, the signed name over its slate underline, one sentence.
const html = `<!doctype html>
<html><head><meta charset="utf-8"><style>
	@font-face { font-family: 'Geist'; src: url(data:font/woff2;base64,${geist}); font-weight: 100 900; }
	@font-face { font-family: 'Hurricane'; src: url(data:font/woff2;base64,${hurricane}); }
	* { margin: 0; box-sizing: border-box; }
	body {
		width: 1200px; height: 630px; padding: 64px 80px 56px;
		background: #ffffff; color: #121212; font-family: 'Geist', sans-serif;
		display: flex; flex-direction: column; justify-content: space-between;
	}
	.name { position: relative; width: max-content; font: 400 158px/0.95 'Hurricane', cursive; white-space: nowrap; }
	.name svg { position: absolute; left: 1%; bottom: -26px; width: 98%; height: 22px; overflow: visible; }
	.desc { font-size: 40px; font-weight: 500; line-height: 1.3; letter-spacing: -0.02em; max-width: 960px; text-wrap: balance; }
	.foot { display: flex; align-items: center; gap: 20px; padding-top: 32px; border-top: 2px solid #e3e7eb; font-size: 26px; color: #55595e; }
	.foot b { color: #121212; font-weight: 600; }
	.foot span { margin-left: auto; }
</style></head><body>
	<div class="name">${escape(site.name)}<svg viewBox="0 0 600 12" preserveAspectRatio="none"><path d="M3 9 C 140 5, 300 3, 450 5 S 575 8, 597 5" fill="none" stroke="#0e1a24" stroke-width="3.5" stroke-linecap="round"/></svg></div>
	<p class="desc">${escape(site.description)}</p>
	<div class="foot"><img src="data:image/svg+xml;base64,${icon}" width="64" height="64" alt=""><b>${escape(site.role)}</b><span>${escape(new URL(site.url).host)}</span></div>
</body></html>`;

const browser = await chromium.launch({ channel: process.env.PW_CHANNEL });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'public/og.png' });
await browser.close();
console.log('wrote public/og.png');
