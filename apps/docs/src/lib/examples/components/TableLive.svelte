<script lang="ts">
	import { Table, type TableColumn } from '@sveltier/ui';

	type Server = { name: string; load: number; requests: number };
	let { servers, selected = $bindable() }: { servers: Server[]; selected?: string } = $props();

	const columns: TableColumn<Server>[] = [
		{ key: 'name', label: 'Server', rowHeader: true, cell: pick },
		{ key: 'load', label: 'Load', sort: true },
		{ key: 'requests', label: 'Requests', sort: true }
	];
</script>

{#snippet pick(server: Server)}
	<button type="button" onclick={() => (selected = server.name)}>{server.name}</button>
{/snippet}

<!-- Fresh server objects arrive every second: itemKey keeps each row's element, the sort
     stays, and the header stays in view while the box scrolls. -->
<Table
	aria-label="Servers"
	{columns}
	items={servers}
	itemKey="name"
	rowAttributes={(server) => ({ 'aria-current': server.name === selected })}
	density="compact"
	style="max-block-size: 24rem"
/>
