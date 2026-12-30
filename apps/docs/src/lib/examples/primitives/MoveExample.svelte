<script lang="ts">
	import { Delta, move } from '@sveltier/ui';

	let { visits }: { visits: { page: string; change: number }[] } = $props();

	// Fastest growing first: a row that changes rank slides to its new place.
	const ranked = $derived([...visits].sort((a, b) => b.change - a.change));
</script>

<ol aria-label="Visits">
	{#each ranked as row (row.page)}
		<li animate:move>
			{row.page}
			<Delta value={row.change} format={{ style: 'percent' }} decimals={2} />
		</li>
	{/each}
</ol>
