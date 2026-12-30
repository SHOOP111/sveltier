<script lang="ts">
	import { Table, Tabs, TextField, type TableColumn } from '@sveltier/ui';

	type Task = { title: string; state: 'open' | 'done'; owner: string; comments: number };
	let { tasks }: { tasks: Task[] } = $props();

	const views = [
		{ value: 'open', label: 'Open' },
		{ value: 'done', label: 'Done' }
	];
	const columns: TableColumn<Task>[] = [
		{ key: 'title', label: 'Title', rowHeader: true },
		{ key: 'owner', label: 'Owner' },
		{ key: 'comments', label: 'Comments' }
	];
	let view = $state('open');
	let query = $state('');
	const shown = $derived(
		tasks.filter(
			(task) => task.state === view && task.title.toLowerCase().includes(query.toLowerCase())
		)
	);
</script>

<!-- A full-height panel: the tabs and the filter stay, the table scrolls under its header. -->
<div class="tasks">
	<Tabs fill aria-label="Tasks" items={views} bind:value={view}>
		{#snippet panel()}
			<TextField label="Filter" type="search" size="sm" bind:value={query} />
			<Table aria-label="Tasks" items={shown} {columns} size="xs" density="dense" />
		{/snippet}
	</Tabs>
</div>

<style>
	.tasks {
		block-size: 100dvh;
	}
</style>
