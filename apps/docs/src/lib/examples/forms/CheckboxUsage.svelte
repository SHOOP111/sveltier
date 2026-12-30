<script>
	import { Checkbox } from '@sveltier/ui';
	let copy = $state(true);
	let accepted = $state(false);
</script>

<Checkbox label="Email me a copy" name="copy" hint="Sent after every change" bind:checked={copy} />

<!-- A label with a link in it is a snippet. -->
<Checkbox name="licence" required bind:checked={accepted}>
	{#snippet label()}
		I accept the <a href="/licence">licence terms</a>
	{/snippet}
</Checkbox>
