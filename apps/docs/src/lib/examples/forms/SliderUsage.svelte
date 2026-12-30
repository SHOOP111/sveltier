<script>
	import { Slider } from '@sveltier/ui';
	let quality = $state(50);
	let focus = $state(40);
</script>

<!-- On a labelled tick, the slider reads out the tick's label. -->
<Slider
	label="Image quality"
	name="quality"
	step={50}
	ticks={[
		{ value: 0, label: 'Small file' },
		{ value: 50, label: 'Balanced' },
		{ value: 100, label: 'Sharp' }
	]}
	bind:value={quality}
/>

<Slider
	label="Time on projects"
	name="focus"
	step={10}
	ticks
	format={(value) => `${value}%`}
	rules={[(value) => value <= 80 || 'Keep it at 80% or under']}
	bind:value={focus}
/>
