<script>
	import { Button, useToast } from '@sveltier/ui';

	// While the component initialises; show() whenever something happens.
	const toast = useToast();

	function archive() {
		// … archive the message
		toast.show('Message archived', {
			action: { label: 'Undo', onclick: restore }
		});
	}

	function restore() {
		// …
	}
</script>

<Button onclick={archive}>Archive message</Button>
<Button variant="outlined" onclick={() => toast.show('Draft saved', { color: 'success' })}>
	Save draft
</Button>
