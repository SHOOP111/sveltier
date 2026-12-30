<script lang="ts">
	// How often a summary is sent, with hints and numbers as values, beside an export format laid out inline.
	import { RadioGroup } from '@sveltier/ui';

	const SCHEDULES = [
		{ value: 1, label: 'Every day' },
		{ value: 7, label: 'Every Monday', hint: 'Fewer, longer emails' },
		{ value: 30, label: 'On the first of the month', disabled: true }
	];
	const FORMATS = [
		{ value: 'pdf', label: 'PDF' },
		{ value: 'csv', label: 'CSV' },
		{ value: 'ods', label: 'ODS' }
	];

	let days = $state<number | null>(null);
	let format = $state<string | null>('pdf');
</script>

<div class="docs-demo">
	<div class="docs-grid-2">
		<RadioGroup
			label="Send a summary"
			name="summary"
			hint="Monthly summaries start after your first full month"
			required
			options={SCHEDULES}
			bind:value={days}
		/>
		<RadioGroup label="Export format" name="format" inline options={FORMATS} bind:value={format} />
	</div>
	<p class="docs-dim">
		Bound values: <code>days = {JSON.stringify(days)}</code>,
		<code>format = {JSON.stringify(format)}</code>
	</p>
</div>
