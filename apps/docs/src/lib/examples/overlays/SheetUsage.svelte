<script>
	import { Button, Checkbox, Sheet } from '@sveltier/ui';
	let unread = $state(false);
</script>

<!-- A drawer from the end edge: the right in left-to-right pages, the left in right-to-left ones. -->
<Sheet title="Filters" closable>
	{#snippet trigger(attributes)}
		<Button {...attributes} variant="outlined">Filters</Button>
	{/snippet}

	<Checkbox label="Unread only" bind:checked={unread} />

	{#snippet actions({ close })}
		<Button onclick={close}>Show results</Button>
	{/snippet}
</Sheet>

<!-- A sheet from the bottom, as on a phone. -->
<Sheet title="Share the report" side="bottom">…</Sheet>
