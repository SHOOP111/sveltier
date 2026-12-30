<script>
	import { Chip } from '@sveltier/ui';
	let labels = $state(['draft', 'urgent', 'client']);
</script>

{#each labels as label (label)}
	<Chip
		closable
		closeLabel="Remove {label}"
		onclose={() => (labels = labels.filter((l) => l !== label))}
	>
		{label}
	</Chip>
{/each}
