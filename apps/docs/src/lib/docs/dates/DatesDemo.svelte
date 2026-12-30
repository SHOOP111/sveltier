<script lang="ts">
	// An appointment and the dates of a project, weekends ruled out as days off, with
	// the values they hold.
	import { DatePicker, DateRangePicker } from '@sveltier/ui';

	let { range = false }: { range?: boolean } = $props();

	const weekend = (date: string) => [0, 6].includes(new Date(date).getUTCDay());
	let day = $state<string | null>('2026-10-26');
	let start = $state<string | null>('2026-10-05');
	let end = $state<string | null>('2026-10-23');
</script>

<div class="docs-demo docs-ticket">
	{#if range}
		<DateRangePicker label="Project dates" isDateDisabled={weekend} bind:start bind:end />
		<p class="docs-dim">start: {start ?? 'null'}, end: {end ?? 'null'}</p>
	{:else}
		<DatePicker
			label="Appointment"
			hint="Weekdays only"
			isDateDisabled={weekend}
			bind:value={day}
		/>
		<p class="docs-dim">value: {day ?? 'null'}</p>
	{/if}
</div>
