<script lang="ts">
	import Icon from '$lib/components/Icon.svelte';
	import { site } from '$lib/data/site';

	let { class: klass = '' }: { class?: string } = $props();

	// A plain form POST to Buttondown, so it works on the static site with no backend. Buttondown
	// asks for a CAPTCHA or shows validation errors on its own page when it needs to, which is why
	// the form opens in a new tab rather than submitting with fetch. New subscribers get a
	// confirmation email from Buttondown before they're added.
	let sent = $state(false);
	const id = $props.id();
</script>

{#if site.newsletter}
	<div class="rounded-md border border-hairline bg-panel p-5 {klass}">
		<h2 class="flex items-center gap-2 text-sm font-semibold text-fg">
			<Icon name="mail" size={15} /> Get new posts by email
		</h2>
		{#if sent}
			<p class="mt-2 font-sans text-sm leading-relaxed text-muted" role="status">
				Almost done. Check your inbox and click the link in the confirmation email.
			</p>
		{:else}
			<p class="mt-2 font-sans text-sm leading-relaxed text-muted">
				One email when a new post goes up. No other mail, and you can unsubscribe at any time.
			</p>
			<form
				action="https://buttondown.com/api/emails/embed-subscribe/{site.newsletter}"
				method="post"
				target="_blank"
				onsubmit={() => setTimeout(() => (sent = true))}
				class="mt-4 flex flex-col gap-2 sm:flex-row"
			>
				<label for="{id}-email" class="sr-only">Email address</label>
				<input
					id="{id}-email"
					type="email"
					name="email"
					required
					autocomplete="email"
					placeholder="you@example.com"
					class="min-w-0 flex-1 rounded border border-hairline bg-bg px-3 py-2 text-sm text-fg placeholder:text-dim focus:border-muted focus:outline-none"
				/>
				<input type="hidden" name="embed" value="1" />
				<button
					type="submit"
					class="rounded border border-fg bg-fg px-4 py-2 text-sm font-semibold text-bg transition-colors hover:bg-transparent hover:text-fg"
				>
					Subscribe
				</button>
			</form>
		{/if}
	</div>
{/if}
