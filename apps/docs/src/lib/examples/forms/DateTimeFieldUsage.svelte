<script lang="ts">
	import { DateTimeField } from '@sveltier/ui';

	// YYYY-MM-DDTHH:mm, local, as <input type="datetime-local"> gives it, or null.
	let starts = $state<string | null>(null);
	let ends = $state<string | null>(null);
</script>

<DateTimeField label="Starts" required name="starts" bind:value={starts} />
<!-- An event ends after it starts: the start is the earliest the end can be. -->
<DateTimeField label="Ends" min={starts ?? undefined} name="ends" bind:value={ends} />
