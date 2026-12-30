<script lang="ts">
	import { Button, Delta, Table, type TableColumn } from '@sveltier/ui';

	type Task = { title: string; planned: number; spent: number };
	let { tasks, onclose }: { tasks: Task[]; onclose: (task: Task) => void } = $props();

	const leftOf = (task: Task) => task.planned - task.spent;

	const columns: TableColumn<Task>[] = [
		{ key: 'title', label: 'Task', rowHeader: true },
		// An id with a value: computed from the item, and sorted by that value.
		{ id: 'left', label: 'Hours left', value: leftOf, sort: true, cell: left },
		// An id with only a cell: content of its own, with a label for screen readers only.
		{ id: 'close', label: 'Close', hideLabel: true, cell: close }
	];
</script>

{#snippet left(task: Task)}
	<Delta value={leftOf(task)} decimals={1} />
{/snippet}

{#snippet close(task: Task)}
	<Button size="sm" variant="text" onclick={() => onclose(task)}>Close {task.title}</Button>
{/snippet}

<Table aria-label="Open tasks" {columns} items={tasks} />
