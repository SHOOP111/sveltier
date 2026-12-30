<script>
	import { Button, SegmentedControl, TextField } from '@sveltier/ui';
	let title = $state('Visits');
	let view = $state('chart');
	let period = $state('week');
</script>

<!-- Ends lined up: the boxes, the groups and the button share a bottom edge. -->
<div class="report-row">
	<TextField label="Title" bind:value={title} />
	<SegmentedControl
		label="View"
		options={[
			{ value: 'chart', label: 'Chart' },
			{ value: 'table', label: 'Table' }
		]}
		bind:value={view}
	/>
	<SegmentedControl
		label="Period"
		options={[
			{ value: 'day', label: 'Day' },
			{ value: 'week', label: 'Week' },
			{ value: 'month', label: 'Month' }
		]}
		bind:value={period}
	/>
	<Button>Add report</Button>
</div>

<style>
	.report-row {
		display: flex;
		flex-wrap: wrap;
		align-items: end;
		gap: var(--sv-space-13);
	}
</style>
