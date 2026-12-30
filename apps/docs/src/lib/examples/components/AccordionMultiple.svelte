<script>
	import { Accordion, Checkbox } from '@sveltier/ui';

	// With multiple, the value is the list of open sections.
	let open = $state(['comments']);
</script>

<Accordion
	multiple
	items={[
		{ value: 'comments', label: 'Comments' },
		{ value: 'security', label: 'Security' }
	]}
	bind:value={open}
>
	{#snippet panel(item)}
		<Checkbox label="Email me about {item.label.toLowerCase()}" />
	{/snippet}
</Accordion>
