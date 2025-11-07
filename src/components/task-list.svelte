<script lang="ts">
	import { Trash2Icon } from '@lucide/svelte';
	import { fade } from 'svelte/transition';
	import type { Task } from '../types';

	let {
		tasks,
		toggleIsCompleted,
		removeTask
	}: {
		tasks: Task[];
		toggleIsCompleted: (task: Task) => void;
		removeTask: (id: string) => void;
	} = $props();
</script>

<section>
	{#each tasks as task}
		<article class="listing" transition:fade>
			<label>
				<input
					checked={task.isCompleted}
					type="checkbox"
					onchange={() => toggleIsCompleted(task)}
				/>
				<span class:completed={task.isCompleted}>
					{task.title}
				</span>
			</label>
			<button onclick={() => removeTask(task.id)}><Trash2Icon /> Remove</button>
		</article>
	{/each}
</section>

<style>
	.listing {
		margin: 1rem;
		display: flex;
		justify-content: space-between;
		align-items: center;
		font-size: 1.2rem;
		font-weight: bold;
		padding: 6px;
		background-color: burlywood;
		border-radius: 5px;
	}
	.completed {
		text-decoration: line-through;
	}
	button {
		display: flex;
		align-items: center;
		gap: 8px;
		font-weight: 600;
		color: orangered;
		outline: none;
		background: antiquewhite;
		border-radius: 6px;
	}
</style>
