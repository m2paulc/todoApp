<script lang="ts">
	import type { Snippet } from 'svelte';

	let {
		title,
		description,
		children
	}: {
		title: string;
		description: string;
		children?: Snippet;
	} = $props();
</script>

<div class="card">
	<h3>{title}</h3>
	<p>{description}</p>
	<div class="content">
		{#if children}
			{@render children()}
		{/if}
	</div>
</div>

<style>
	.card {
		display: flex;
		flex-flow: column;
		justify-content: center;
		align-items: center;
		border: 1px solid #ccc;
		border-radius: 8px;
		box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
		padding: 10px;
		margin: 2rem;
		max-width: 300px;
	}

	h3 {
		color: #333;
		font-size: 3rem;
		font-weight: bold;
	}

	p {
		margin: 0px 1rem 0px 1rem;
		color: #666;
		font-size: 1.5rem;
		text-align: center;
	}

	.content {
		margin-top: 10px;
	}
</style>
