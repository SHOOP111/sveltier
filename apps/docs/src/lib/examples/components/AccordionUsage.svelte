<script>
	import { Accordion } from '@sveltier/ui';

	const answers = new Map([
		['cost', 'Delivery is free for orders of three items or more.'],
		['timing', 'Most parcels arrive the next working day; large furniture takes up to two weeks.'],
		['changes', 'You can change or cancel an order until it is packed.']
	]);
	let open = $state('cost');
</script>

<Accordion
	items={[
		{ value: 'cost', label: 'What does delivery cost?' },
		{ value: 'timing', label: 'How long does delivery take?' },
		{ value: 'changes', label: 'Can I change my order?' }
	]}
	bind:value={open}
>
	{#snippet panel(item)}
		<p>{answers.get(item.value)}</p>
	{/snippet}
</Accordion>
