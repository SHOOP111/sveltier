<script lang="ts">
	import { Chip, Timeline, type TimelineItem } from '@sveltier/ui';

	type Change = TimelineItem & { author: string };
	let { changes }: { changes: Change[] } = $props();
</script>

<Timeline aria-label="Changes" items={changes} relative>
	{#snippet item(change)}
		<strong>{change.title}</strong>
		<Chip size="sm">{change.author}</Chip>
	{/snippet}
</Timeline>
