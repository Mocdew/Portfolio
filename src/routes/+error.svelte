<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head><title>{page.status} not found</title></svelte:head>

<section class="py-24">
	<p class="font-sign text-[7rem] leading-none text-fg" aria-hidden="true">{page.status}</p>
	<h1 class="mt-6 text-2xl font-semibold tracking-tight text-fg">
		{page.status === 404
			? 'This page doesn’t exist. The models are fine, though.'
			: 'Something went wrong.'}
	</h1>
	<p class="mt-2 text-muted">
		{page.status === 404
			? `${page.url.pathname}: no such file or directory`
			: (page.error?.message ?? 'error')}
	</p>
	<a
		href="/"
		class="mt-8 inline-flex min-h-11 items-center rounded-full bg-fg px-5 text-sm font-semibold text-bg"
		>Back home</a
	>
</section>
