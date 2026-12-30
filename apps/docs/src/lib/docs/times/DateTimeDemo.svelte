<script lang="ts">
	// When a workshop starts and ends: it can end no earlier than it starts. Weekends are ruled
	// out, as the building is closed on them.
	import { DateTimeField } from '@sveltier/ui';

	const weekend = (date: string) => [0, 6].includes(new Date(date).getUTCDay());
	let starts = $state<string | null>('2026-10-26T09:30');
	let ends = $state<string | null>(null);
</script>

<div class="docs-demo docs-ticket">
	<DateTimeField label="Starts" isDateDisabled={weekend} required bind:value={starts} />
	<DateTimeField
		label="Ends"
		hint="Optional"
		min={starts ?? undefined}
		isDateDisabled={weekend}
		bind:value={ends}
	/>
	<p class="docs-dim">starts: {starts ?? 'null'}, ends: {ends ?? 'null'}</p>
</div>
