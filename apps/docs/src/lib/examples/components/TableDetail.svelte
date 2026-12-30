<script lang="ts">
	import { Button, Table, type TableColumn } from '@sveltier/ui';

	type Request = {
		id: string;
		subject: string;
		from: string;
		hours: number;
		message: string;
	};

	const requests: Request[] = [
		{
			id: 'r1',
			subject: 'Export stops halfway',
			from: 'Jamie Kerr',
			hours: 2,
			message: 'It stops at 50% for boards with many pictures.'
		},
		{
			id: 'r2',
			subject: 'Change of address',
			from: 'Ana Ruiz',
			hours: 5,
			message: 'We moved: please send the samples to the new studio.'
		},
		{
			id: 'r3',
			subject: 'Two seats more',
			from: 'Tomás Vega',
			hours: 9,
			message: 'Two people join us in May and need a seat each.'
		},
		{
			id: 'r4',
			subject: 'Dark mode in print',
			from: 'Mei Tan',
			hours: 26,
			message: 'Pages print with a dark background.'
		}
	];

	const columns: TableColumn<Request>[] = [
		{ key: 'subject', label: 'Subject', rowHeader: true, sort: true },
		{ key: 'from', label: 'From', stack: 'secondary' },
		{
			key: 'hours',
			label: 'Waiting',
			sort: true,
			stack: 'primary',
			format: (hours) => `${hours} h`
		}
	];

	// The id of the open request, or null: bind it to open one from elsewhere, or to save it.
	let expanded = $state<string | null>(null);
</script>

<!-- A press on a row opens its message right under it; on a phone, under its block. -->
<Table caption="Requests" {columns} items={requests} itemKey="id" stack="sm" bind:expanded>
	{#snippet detail(request, close)}
		<div class="message">
			<p>{request.message}</p>
			<Button size="sm" variant="tonal" onclick={close}>Done</Button>
		</div>
	{/snippet}
</Table>

<style>
	.message {
		display: flex;
		flex-wrap: wrap;
		gap: var(--sv-space-8) var(--sv-space-13);
		align-items: center;
		justify-content: space-between;
	}

	.message p {
		margin: 0;
	}
</style>
