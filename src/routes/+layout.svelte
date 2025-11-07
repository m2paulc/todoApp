<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';
	import '@picocss/pico';
	import { Toaster } from 'svelte-sonner';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Toaster position="top-right" richColors />

{@render children()}

<style>
	:global(*) {
		font-family: Arial, sans-serif;
		font-size: 1.2rem;
	}
</style>
