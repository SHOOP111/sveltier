<script>
	import { Tabs } from '@sveltier/ui';
	let section = $state('overview');
</script>

<Tabs
	aria-label="Project"
	items={[
		{ value: 'overview', label: 'Overview' },
		{ value: 'activity', label: 'Activity' }
	]}
	bind:value={section}
>
	{#snippet panel(item)}
		{#if item.value === 'overview'}
			<p>What is done, what is left, and who is on it.</p>
		{:else}
			<p>Comments and changes, newest first.</p>
		{/if}
	{/snippet}
</Tabs>
