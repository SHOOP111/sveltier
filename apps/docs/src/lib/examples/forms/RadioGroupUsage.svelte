<script>
	import { RadioGroup } from '@sveltier/ui';
	let days = $state(null);
</script>

<RadioGroup
	label="Send a summary"
	name="summary"
	required
	options={[
		{ value: 1, label: 'Every day' },
		{ value: 7, label: 'Every Monday', hint: 'Fewer, longer emails' },
		{ value: 30, label: 'On the first of the month', disabled: true }
	]}
	bind:value={days}
/>
