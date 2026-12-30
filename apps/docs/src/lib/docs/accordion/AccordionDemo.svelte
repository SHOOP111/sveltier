<script lang="ts">
	// Questions about delivery, one answer open at a time, with one question not available yet.
	import { Accordion, type AccordionItem } from '@sveltier/ui';

	const items: AccordionItem[] = [
		{ value: 'cost', label: 'What does delivery cost?' },
		{ value: 'timing', label: 'How long does delivery take?' },
		{ value: 'changes', label: 'Can I change my order?' },
		{ value: 'slots', label: 'Can I pick a time slot? (coming soon)', disabled: true }
	];
	const answers: Record<string, string> = {
		cost: 'Delivery is free for orders of three items or more. Smaller orders show the cost before you pay.',
		timing:
			'Most parcels arrive the next working day. Large furniture takes up to two weeks, and orders placed at the weekend leave on Monday.',
		changes:
			'You can change or cancel an order until it is packed. After that, send it back for free.',
		slots: 'Time slots are not available yet.'
	};

	let open = $state<string | null>('cost');
</script>

<div class="docs-demo">
	<Accordion {items} bind:value={open}>
		{#snippet panel(item)}
			<p>{answers[item.value]}</p>
		{/snippet}
	</Accordion>
	<p class="docs-dim">Open: <code>{JSON.stringify(open)}</code></p>
</div>
