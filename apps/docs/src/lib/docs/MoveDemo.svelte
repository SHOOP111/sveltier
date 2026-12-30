<script lang="ts">
	// Pages ranked by how much their visits changed. Each tick moves the changes on a fixed walk, so
	// the page renders the same every time, and a row that changes rank slides to its new place.
	import { Delta, move } from '@sveltier/ui';

	const START = [
		{ page: 'Home', change: 0.012 },
		{ page: 'Guides', change: 0.031 },
		{ page: 'Pricing', change: -0.008 },
		{ page: 'Blog', change: 0.004 },
		{ page: 'Careers', change: -0.021 }
	];

	let visits = $state(START);
	let step = 0;
	const ranked = $derived([...visits].sort((a, b) => b.change - a.change));

	function tick() {
		step += 1;
		visits = visits.map((row, i) => ({
			...row,
			change: Math.round((row.change + Math.sin(step * 2.1 + i * 1.7) * 0.021) * 10000) / 10000
		}));
	}
</script>

<div class="docs-demo">
	<div class="docs-demo__controls">
		<button type="button" class="docs-button" onclick={tick}>Next tick</button>
	</div>
	<ol class="docs-ranking" aria-label="Visits, fastest growing page first">
		{#each ranked as row (row.page)}
			<li animate:move>
				<span>{row.page}</span>
				<Delta value={row.change} format={{ style: 'percent' }} decimals={2} />
			</li>
		{/each}
	</ol>
	<p class="docs-dim">
		Each tick moves the changes; a row that changes rank slides to its new place. A Table sorted by
		a column does the same.
	</p>
</div>
