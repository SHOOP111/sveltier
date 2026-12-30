<script lang="ts">
	// An image quality with labelled ticks read out as words, beside a percentage with a tick on every
	// step and a rule.
	import { Slider } from '@sveltier/ui';

	const QUALITIES = [
		{ value: 0, label: 'Small file' },
		{ value: 50, label: 'Balanced' },
		{ value: 100, label: 'Sharp' }
	];

	let quality = $state(50);
	let focus = $state(40);
</script>

<div class="docs-demo">
	<div class="docs-grid-2">
		<Slider label="Image quality" name="quality" step={50} ticks={QUALITIES} bind:value={quality} />
		<Slider
			label="Time on projects"
			name="focus"
			step={10}
			ticks
			format={(value) => `${value}%`}
			hint="Leave a day a week for everything else"
			rules={[(value) => value <= 80 || 'Keep it at 80% or under']}
			bind:value={focus}
		/>
	</div>
	<p class="docs-dim">
		Bound values: <code>quality = {JSON.stringify(quality)}</code>,
		<code>focus = {JSON.stringify(focus)}</code>
	</p>
</div>
