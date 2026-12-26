import type { NextConfig } from 'next';

const isCloudflare = Boolean(process.env.WORKERS_CI || process.env.CF_PAGES);

const config: NextConfig = {
	// Stops `next dev` writing an AGENTS.md into the repo.
	agentRules: false,
	...(isCloudflare
		? { output: 'export' }
		: {
				// LendTrial used to be called Limit Rehearsal. Next keeps the query string and the
				// browser keeps the #anchor, so old links land in the right place. On Cloudflare,
				// public/_redirects serves the same 308 redirect.
				redirects: async () => [
					{
						source: '/projects/limit-rehearsal',
						destination: '/projects/lendtrial',
						permanent: true
					}
				]
			})
};

export default config;
