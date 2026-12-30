<script lang="ts">
	// Meeting rooms grouped by floor, one of them under repair, each with what it seats.
	import { Select, type SelectOption } from '@sveltier/ui';

	const ROOMS: SelectOption<string>[] = [
		{ value: 'atlas', label: 'Atlas', description: '12 seats', group: 'Ground floor' },
		{ value: 'birch', label: 'Birch', description: '6 seats', group: 'Ground floor' },
		{ value: 'cedar', label: 'Cedar', description: '4 seats', group: 'Ground floor' },
		{ value: 'delta', label: 'Delta', description: '8 seats', group: 'First floor' },
		{
			value: 'ember',
			label: 'Ember',
			description: '10 seats · under repair',
			group: 'First floor',
			disabled: true
		},
		{ value: 'fjord', label: 'Fjord', description: '20 seats', group: 'Top floor' },
		{ value: 'grove', label: 'Grove', description: '6 seats', group: 'Top floor' }
	];
	let room = $state<string | null>('birch');
</script>

<div class="docs-demo docs-ticket">
	<Select label="Meeting room" placeholder="Choose a room" options={ROOMS} bind:value={room} />
	<p class="docs-dim">Value: {room ?? 'null'}</p>
</div>
