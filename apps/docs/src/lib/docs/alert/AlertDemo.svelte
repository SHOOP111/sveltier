<script lang="ts">
	// The four types, a closable alert that can come back, and an alert with an action.
	import { Alert, Button } from '@sveltier/ui';

	let open = $state(true);
</script>

<div class="docs-demo">
	<Alert type="info">The September report is ready to download.</Alert>
	<Alert type="success" title="Invitation sent">Alex Morgan has seven days to accept it.</Alert>
	<Alert type="warning" variant="outlined">Your trial ends next month.</Alert>
	<Alert type="error" title="Upload failed">
		Walkthrough.mp4 is larger than 50 MB.
		{#snippet actions()}
			<Button size="sm" color="error" variant="tonal">Choose another file</Button>
		{/snippet}
	</Alert>
	<Alert bind:open closable closeLabel="Dismiss tip" variant="elevated" color="neutral">
		Tip: press <kbd>/</kbd> to search your files.
	</Alert>
	{#if !open}
		<div class="docs-actions">
			<Button size="sm" variant="text" onclick={() => (open = true)}>Show the tip again</Button>
		</div>
	{/if}
</div>
