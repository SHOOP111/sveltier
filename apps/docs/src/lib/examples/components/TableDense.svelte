<script lang="ts">
	import { DefaultsProvider, Table, type TableColumn } from '@sveltier/ui';

	type Entry = { id: string; time: string; path: string; duration: number };
	let { entries }: { entries: Entry[] } = $props();

	const columns: TableColumn<Entry>[] = [
		{ key: 'time', label: 'Time' },
		{ key: 'path', label: 'Path' },
		{ key: 'duration', label: 'Duration', format: (ms) => `${ms} ms` }
	];
</script>

<!-- Rows about 20px tall: one table, or every table and control under the provider. -->
<Table caption="Requests" {columns} items={entries} itemKey="id" size="xs" density="dense" />

<DefaultsProvider defaults={{ global: { size: 'xs', density: 'dense' } }}>
	<Table caption="Requests" {columns} items={entries} itemKey="id" />
</DefaultsProvider>
