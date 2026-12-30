<script lang="ts">
	// The sections of a project as tabs, with a panel for the selected one; then the same tabs marked with a
	// wash behind the selected one.
	import { Tabs, type TabsItem } from '@sveltier/ui';

	const ITEMS: TabsItem[] = [
		{ value: 'overview', label: 'Overview' },
		{ value: 'activity', label: 'Activity' },
		{ value: 'files', label: 'Files' },
		{ value: 'budget', label: 'Budget', disabled: true }
	];
	const CONTENT: Record<string, string> = {
		overview: '12 of 18 tasks done, with two weeks to go.',
		activity: '14 comments this week, 2 still open.',
		files: '23 files. The brief changed yesterday.'
	};
	let section = $state('overview');
	let range = $state('activity');
</script>

<div class="docs-demo">
	<Tabs aria-label="Project" items={ITEMS} bind:value={section}>
		{#snippet panel(item)}
			<p class="docs-tabs-panel">{CONTENT[item.value]}</p>
		{/snippet}
	</Tabs>
</div>
<div class="docs-demo">
	<Tabs aria-label="Sections" mark="background" items={ITEMS} bind:value={range} />
</div>
