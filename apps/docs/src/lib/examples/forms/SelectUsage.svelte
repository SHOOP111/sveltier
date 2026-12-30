<script lang="ts">
	import { Select } from '@sveltier/ui';

	let room = $state<string | null>(null);
</script>

<!-- Items with a group show under its name; a disabled one is skipped by the keys. -->
<Select
	label="Meeting room"
	name="room"
	placeholder="Choose a room"
	required
	options={[
		{ value: 'atlas', label: 'Atlas', group: 'Ground floor' },
		{ value: 'birch', label: 'Birch', group: 'Ground floor' },
		{ value: 'delta', label: 'Delta', group: 'First floor' },
		{ value: 'ember', label: 'Ember', group: 'First floor', disabled: true }
	]}
	bind:value={room}
/>
