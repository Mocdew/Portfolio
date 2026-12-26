import type { NextConfig } from 'next';

const config: NextConfig = {
	// Stops `next dev` writing an AGENTS.md into the repo.
	agentRules: false,
	// LendTrial used to be called Limit Rehearsal. Next keeps the query string and the browser keeps
	// the #anchor, so old links land in the right place.
	redirects: async () => [
		{ source: '/projects/limit-rehearsal', destination: '/projects/lendtrial', permanent: true }
	]
};

export default config;
