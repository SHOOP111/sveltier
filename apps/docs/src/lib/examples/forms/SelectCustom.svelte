<script lang="ts">
	import { Select, type SelectOption } from '@sveltier/ui';

	type Room = SelectOption & { floor: string };
	let { rooms }: { rooms: Room[] } = $props();
	let room = $state<string | null>(null);
</script>

<!-- The option and the chosen value drawn your own way: the room, then its floor. -->
<Select label="Meeting room" options={rooms} bind:value={room}>
	{#snippet option(item)}
		<strong>{item.label}</strong> <small>{item.floor}</small>
	{/snippet}
	{#snippet selection(item)}
		{item.label} · {item.floor}
	{/snippet}
</Select>
