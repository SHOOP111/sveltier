<script lang="ts">
	// Filters that toggle, the same with a quiet off state, removable tags, and a few colours.
	import { Chip, type Color } from '@sveltier/ui';

	const FILTERS = ['Image', 'Document', 'Video', 'Audio'];
	let chosen = $state<Record<string, boolean>>({
		Image: true,
		Document: false,
		Video: false,
		Audio: false
	});
	const TOPICS = ['Design', 'Research', 'Writing', 'Code'];
	let topics = $state<Record<string, boolean>>({
		Design: true,
		Research: true,
		Writing: false,
		Code: false
	});
	let tags = $state(['draft', 'urgent', 'client', 'blog']);
	const STATUSES: Array<{ label: string; color: Color }> = [
		{ label: 'Done', color: 'success' },
		{ label: 'Waiting', color: 'warning' },
		{ label: 'Blocked', color: 'error' },
		{ label: 'Planned', color: 'info' }
	];
	const count = $derived(Object.values(chosen).filter(Boolean).length);
</script>

<div class="docs-demo">
	<div class="docs-actions" role="group" aria-label="File types">
		{#each FILTERS as filter (filter)}
			<Chip bind:selected={chosen[filter]}>{filter}</Chip>
		{/each}
	</div>
	<p class="docs-dim" aria-live="polite">
		{count} of {FILTERS.length} file types shown.
	</p>
	<div class="docs-actions" role="group" aria-label="Topics">
		{#each TOPICS as topic (topic)}
			<Chip offVariant="text" bind:selected={topics[topic]}>{topic}</Chip>
		{/each}
	</div>
	<div class="docs-actions" role="group" aria-label="Labels">
		{#each tags as tag (tag)}
			<Chip
				closable
				closeLabel="Remove {tag}"
				onclose={() => (tags = tags.filter((t) => t !== tag))}
			>
				{tag}
			</Chip>
		{/each}
		{#if tags.length === 0}
			<span class="docs-dim">No labels left.</span>
		{/if}
	</div>
	<div class="docs-actions">
		{#each STATUSES as status (status.label)}
			<Chip color={status.color}>{status.label}</Chip>
		{/each}
	</div>
</div>
