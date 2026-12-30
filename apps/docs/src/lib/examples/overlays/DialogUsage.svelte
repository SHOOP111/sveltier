<script>
	import { Button, Dialog } from '@sveltier/ui';

	function remove() {
		// …
	}
</script>

<Dialog title="Delete this project?" size="sm">
	{#snippet trigger(attributes)}
		<Button {...attributes} color="error" variant="tonal">Delete project</Button>
	{/snippet}

	Its tasks and files go with it. You can bring it back for 30 days.

	{#snippet actions({ close })}
		<Button variant="text" onclick={close}>Keep it</Button>
		<Button
			color="error"
			onclick={() => {
				remove();
				close();
			}}>Delete</Button
		>
	{/snippet}
</Dialog>
