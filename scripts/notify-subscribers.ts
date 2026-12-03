// Emails Buttondown subscribers about new blog posts. Run by .github/workflows/notify-subscribers.yml
// after a push to main adds a post; it can also be run by hand:
//   node scripts/notify-subscribers.ts --dry-run src/content/blog/<slug>.md
// Sending needs BUTTONDOWN_API_KEY (an API key from buttondown.com/keys with sending access).
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { site } from '../src/lib/data/site.ts';

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const files = args.filter((a) => !a.startsWith('--'));
const apiKey = process.env.BUTTONDOWN_API_KEY;

/** Reads the simple `key: value` frontmatter the posts use. Quoted values are unquoted. */
function frontmatter(source: string): Record<string, string> {
	const block = source.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
	const fields: Record<string, string> = {};
	for (const line of block.split(/\r?\n/)) {
		const m = line.match(/^(\w+):\s*(.*)$/);
		if (!m) continue;
		let value = m[2].trim();
		if (value.startsWith("'") && value.endsWith("'"))
			value = value.slice(1, -1).replace(/''/g, "'");
		else if (value.startsWith('"') && value.endsWith('"')) value = JSON.parse(value);
		fields[m[1]] = value;
	}
	return fields;
}

/** Waits for the post to be live, so the email never links to a page that isn't deployed yet. */
async function waitUntilLive(url: string) {
	const deadline = Date.now() + 15 * 60_000;
	while (Date.now() < deadline) {
		const res = await fetch(url, { method: 'HEAD' }).catch(() => null);
		if (res?.ok) return;
		console.log(`  ${url} is not live yet (${res?.status ?? 'no response'}), retrying in 20s`);
		await new Promise((r) => setTimeout(r, 20_000));
	}
	throw new Error(`${url} was still not live after 15 minutes`);
}

async function send(subject: string, body: string) {
	const res = await fetch('https://api.buttondown.com/v1/emails', {
		method: 'POST',
		headers: { Authorization: `Token ${apiKey}`, 'Content-Type': 'application/json' },
		body: JSON.stringify({ subject, body, status: 'about_to_send' })
	});
	if (!res.ok) throw new Error(`Buttondown returned ${res.status}: ${await res.text()}`);
}

if (!files.length) {
	console.log('No new posts.');
	process.exit(0);
}
if (!dryRun && !apiKey) {
	console.log('BUTTONDOWN_API_KEY is not set, so no emails were sent.');
	process.exit(0);
}

for (const file of files) {
	const slug = basename(file, '.md');
	const meta = frontmatter(readFileSync(file, 'utf8'));
	if (meta.draft === 'true') {
		console.log(`Skipping ${slug}: it is a draft.`);
		continue;
	}
	const url = new URL(`/blog/${slug}`, site.url).href;
	const image = meta.image
		? `![${meta.imageAlt ?? ''}](${new URL(meta.image, site.url).href})\n\n`
		: '';
	const body = `${image}${meta.description}\n\n**[Read the post →](${url})**\n`;

	console.log(`\n${dryRun ? '[dry run] ' : ''}Subject: ${meta.title}\n\n${body}`);
	if (dryRun) continue;
	await waitUntilLive(url);
	await send(meta.title, body);
	console.log(`Sent "${meta.title}" to subscribers.`);
}
