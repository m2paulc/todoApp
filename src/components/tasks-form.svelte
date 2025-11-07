<script lang="ts">
	let newTask = $state('');
	let { addTask }: { addTask: (newTask: string) => void } = $props();

	function formSubmitted(e: SubmitEvent) {
		e.preventDefault();
		addTask(newTask);
		newTask = '';
	}
</script>

<form onsubmit={formSubmitted}>
	<label for="newTask">New Task</label>
	<input id="newTask" name="newTask" bind:value={newTask} />
	<div class="button-container">
		<button>Add</button>
	</div>
</form>

<style>
	form {
		max-width: 100svw;
		display: flex;
		flex-direction: column;
		gap: 1rem;
		margin-bottom: 2rem;
	}
	label {
		display: block;
		width: 100%;
		font-size: 1.5rem;
		font-weight: bold;
	}
	input {
		width: 100%;
		padding: 10px;
		border: 2px solid goldenrod;
		border-radius: 6px;
		outline: none;
	}
	.button-container {
		display: flex;
		justify-content: flex-end;
	}
</style>
