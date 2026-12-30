<script lang="ts">
	// Three springs chase the same target, one per preset.
	import { spring, type SpringPreset } from '@sveltier/ui';

	const PRESETS: SpringPreset[] = ['snappy', 'standard', 'gentle'];
	// Each press swaps the golden split: 38.2% and 61.8%.
	const SPLIT = [38.2, 61.8] as const;

	const widths = PRESETS.map((preset) => ({ preset, width: spring<number>(SPLIT[0], preset) }));
	let side = 0;

	function swap() {
		side = 1 - side;
		for (const { width } of widths) width.target = SPLIT[side]!;
	}
</script>

<div class="docs-demo">
	<div class="docs-actions">
		<button type="button" class="docs-button" onclick={swap}>Swap the split</button>
	</div>
	<ul class="docs-springs" aria-label="Width by spring preset">
		{#each widths as { preset, width } (preset)}
			<li class="docs-spring">
				<span class="docs-spring__name">{preset}</span>
				<span class="docs-spring__track" aria-hidden="true">
					<span class="docs-spring__fill" style:transform="scaleX({width.current / 100})"></span>
				</span>
				<span class="docs-num">{width.current.toFixed(1)}%</span>
			</li>
		{/each}
	</ul>
	<p class="docs-dim">
		Swap the split to move all three to the other side of the golden split. With reduced motion
		turned on, they jump there at once.
	</p>
</div>
