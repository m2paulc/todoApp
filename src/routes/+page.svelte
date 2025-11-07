<script lang="ts">
	import { toast } from 'svelte-sonner';
	import Card from '../components/card.svelte';
	import TaskList from '../components/task-list.svelte';
	import TasksForm from '../components/tasks-form.svelte';
	import type { Filter, Task } from '../types';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	// Initialize tasks from server data
	let tasks = $state<Task[]>(data.tasks);
	let totalCompleted = $derived(tasks.reduce((total, task) => total + Number(task.isCompleted), 0));
	let currentFilter = $state<Filter>('all');
	let filteredTasks = $derived.by(() => {
		switch (currentFilter) {
			case 'all': {
				return tasks;
			}
			case 'todo': {
				return tasks.filter((task) => !task.isCompleted);
			}
			case 'completed': {
				return tasks.filter((task) => task.isCompleted);
			}
		}
		return tasks;
	});
	let saving = $state(false);

	async function saveTasks() {
		saving = true;
		try {
			const response = await fetch('/api/tasks', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(tasks)
			});

			if (!response.ok) {
				throw new Error('Failed to save');
			}

			toast.success('Tasks saved!');
		} catch (error) {
			console.error(error);
			toast.error('Failed to save tasks');
		} finally {
			saving = false;
		}
	}

	function addTask(newTask: string) {
		tasks.push({
			id: crypto.randomUUID(),
			title: newTask,
			isCompleted: false
		});
		saveTasks();
	}

	function toggleIsCompleted(task: Task) {
		task.isCompleted = !task.isCompleted;
		saveTasks();
	}

	function removeTask(id: string) {
		const index = tasks.findIndex((task) => task.id === id);
		tasks.splice(index, 1);
		saveTasks();
	}
</script>

{#snippet filterButton(filter: Filter)}
	<button
		onclick={() => (currentFilter = filter)}
		class:contrast={currentFilter === filter}
		class="secondary filterButton">{filter}</button
	>
{/snippet}

<main>
	<h1>Welcome to SvelteKit Task App</h1>
	<div class="dashboard">
		<Card title={tasks.length.toLocaleString()} description="Total Number of Tasks" />
		<Card title={totalCompleted.toLocaleString()} description="Total Tasks Completed" />
	</div>
	<TasksForm {addTask} />
	{#if tasks.length}
		<div class="button-container">
			{@render filterButton('all')}
			{@render filterButton('todo')}
			{@render filterButton('completed')}
		</div>
	{/if}
	<TaskList tasks={filteredTasks} {toggleIsCompleted} {removeTask} />
</main>

<style>
	h1 {
		font-size: xx-large;
		text-align: center;
	}
	main {
		margin: 1rem auto;
		max-width: 800px;
	}
	.dashboard {
		width: 100%;
		display: flex;
		flex-flow: row;
		justify-content: center;
		align-items: center;
	}
	.filterButton {
		text-transform: capitalize;
	}
	.button-container {
		display: flex;
		justify-content: end;
		margin-bottom: 1rem;
		gap: 0.5rem;
	}
</style>
