<script>
	import { Alert, Button } from '@sveltier/ui';
</script>

<Alert type="error" title="Upload failed">
	Walkthrough.mp4 is larger than 50 MB.
	{#snippet actions()}
		<Button size="sm" variant="tonal" color="error">Choose another file</Button>
	{/snippet}
</Alert>

<Alert type="success" closable>Invitation sent.</Alert>
