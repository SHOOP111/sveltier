<script lang="ts">
	import { Table, type TableColumn } from '@sveltier/ui';

	type Row = { person: string; hours: Record<string, number> };
	let { rows, weeks }: { rows: Row[]; weeks: string[] } = $props();

	// One column per week the reader picked, all drawn by the same snippet.
	const columns: TableColumn<Row>[] = $derived([
		{ key: 'person', label: 'Person', rowHeader: true },
		...weeks.map((week): TableColumn<Row> => ({ id: week, label: week, cell: hours }))
	]);
</script>

{#snippet hours(row: Row, column: TableColumn<Row>)}
	<a href="/hours/{column.id}/{row.person}">{row.hours[column.id ?? '']} h</a>
{/snippet}

<Table aria-label="Hours" items={rows} {columns} />
